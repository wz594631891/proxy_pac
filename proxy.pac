function FindProxyForURL(url, host) {
    // 代理地址
    var proxy = "PROXY 192.168.0.2:7897";

    // 检测代理主机是否可解析
    if (isResolvable("192.168.0.2")) {
        return proxy;
    }

    // 如果不可解析（电脑关机或不在局域网），则直连
    return "DIRECT";
}
