/**
 * 脚本名：proxy_config_v1.2.pac
 * 版本号：1.2
 * 适用场景：Clash Verge 作为局域网代理服务器，支持服务器关机自动直连
 */

function FindProxyForURL(url, host) {
    // 定义 Clash Verge 的局域网地址和端口
    var proxy = "PROXY 192.168.0.2:7897";
    
    // 1. 排除本地流量和内网流量，直接连接不走代理
    if (isPlainHostName(host) || 
        shExpMatch(host, "*.local") || 
        shExpMatch(host, "192.168.*") || 
        shExpMatch(host, "10.*") || 
        host === "localhost" || 
        host === "127.0.0.1") {
        return "DIRECT";
    }

    // 2. 核心：返回代理，如果失败则回退到直连
    // 浏览器会自动探测 192.168.0.2:7897 是否在线
    return proxy + "; DIRECT";
}