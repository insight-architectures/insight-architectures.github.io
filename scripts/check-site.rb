require "cgi"
require "json"
require "net/http"
require "uri"
require "webrick"

# Smoke test for the built site: serves _site on an ephemeral loopback port, checks the
# main pages, then follows every local reference in the generated HTML and CSS and the
# web manifest icons. External references (CDNs, social links) are not checked.

# Built pages contain UTF-8 text; read them as UTF-8 whatever the shell locale is.
Encoding.default_external = Encoding::UTF_8

site = File.expand_path("../_site", __dir__)
abort "Build the site first with bundle exec jekyll build" unless File.directory?(site)

PAGES = %w[/ /team/ /customers/ /customers/varden/ /contact-us/].freeze

server = WEBrick::HTTPServer.new(
  BindAddress: "127.0.0.1",
  Port: 0,
  DocumentRoot: site,
  Logger: WEBrick::Log.new(File::NULL, WEBrick::Log::FATAL),
  AccessLog: []
)
thread = Thread.new { server.start }
port = server.listeners.first.addr[1]
origin = "http://127.0.0.1:#{port}"
checked = {}

check = lambda do |reference, source|
  reference = CGI.unescapeHTML(reference.strip)
  next if reference.empty? || reference.start_with?("#")

  uri = URI.join("#{origin}#{source}", reference)
  next unless uri.scheme == "http" && uri.host == "127.0.0.1" && uri.port == port
  next if checked[uri.path]

  response = Net::HTTP.get_response(uri)
  abort "#{source}: #{reference} returned HTTP #{response.code}" unless response.is_a?(Net::HTTPSuccess)
  checked[uri.path] = true
  response.body
end

begin
  PAGES.each do |path|
    html = check.call(path, "/")
    abort "#{path} has no page heading" unless html.match?(/<h1\b/)
    abort "#{path} has no title" unless html.match?(%r{<title>[^<]+</title>})
    abort "#{path} has no canonical URL" unless html.match?(/<link rel="canonical"/)
  end

  sitemap = check.call("/sitemap.xml", "/")
  PAGES.each do |path|
    abort "sitemap.xml does not list #{path}" unless sitemap.include?("<loc>https://www.insightarchitectures.com#{path}</loc>")
  end
  abort "404.html is missing" unless File.file?("#{site}/404.html")

  Dir.glob("#{site}/**/*.{html,css}").each do |file|
    source = file.delete_prefix(site).tr("\\", "/")
    content = File.read(file)
    references = if file.end_with?(".html")
      content.scan(/(?:src|href)\s*=\s*["']([^"']+)["']/i).flatten
    else
      content.scan(/url\(\s*["']?([^"')]+)["']?\s*\)/i).flatten
    end
    references.each { |reference| check.call(reference, source) }
  end

  manifest = "/assets/favicons/manifest.json"
  JSON.parse(File.read("#{site}#{manifest}")).fetch("icons").each do |icon|
    check.call(icon.fetch("src"), manifest)
  end

  puts "Passed: #{PAGES.size} pages and #{checked.size} local pages/assets over HTTP"
ensure
  server.shutdown
  thread.join
end
