function FindProxyForURL(url, host) {
    var direct = "DIRECT";
    var proxy = "PROXY 110.42.36.9:8080";  // 这里用你的代理服务器

  // 1. Gemini 相关域名
    if (dnsDomainIs(host, "gemini.google.com") || 
        dnsDomainIs(host, "generativelanguage.googleapis.com") ||
        shExpMatch(host, "*.gemini.google.com")) {
        return proxy;
    }

    // 2. Copilot / Bing / Microsoft AI 相关域名
    if (dnsDomainIs(host, "copilot.microsoft.com") ||
        dnsDomainIs(host, "sydney.bing.com") ||
        dnsDomainIs(host, "edgeservices.bing.com") ||
        shExpMatch(host, "*.copilot.microsoft.com")) {
        return proxy;
    }

    // 其他全部直连
    return direct;
}
