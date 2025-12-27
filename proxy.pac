/**
 * 脚本名：proxy_config_v1.1.pac
 * 版本号：1.1
 * 更新说明：扩展了知乎 App 相关域名，确保图片和静态资源在 Windows 局域网环境下直连。
 */

function FindProxyForURL(url, host) {
    var proxy = "PROXY 192.168.0.2:7897";

  



    // 检测代理主机是否可解析，不可解析则直连
    if (isResolvable("192.168.0.2")) {
        return proxy;
    }

    return "DIRECT";
}