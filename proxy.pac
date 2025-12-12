function FindProxyForURL(url, host) {
    var direct = "DIRECT";
    var proxy = "PROXY 110.42.36.9:8080";  // 这里用你的代理服务器

    // 如果是 copilot.microsoft.com 就走代理
    if (dnsDomainIs(host, "copilot.microsoft.com")) {
        return proxy;
    }

    // 其他全部直连
    return direct;
}
