function FindProxyForURL(url, host) {
    var proxy = "PROXY 192.168.0.2:7897";


    // 检测代理主机是否可解析
    if (isResolvable("192.168.0.2")) {
        return proxy;
    }

    return "DIRECT";
}
