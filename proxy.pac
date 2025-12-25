/**
 * 脚本名：proxy_config_v1.1.pac
 * 版本号：1.1
 * 更新说明：扩展了知乎 App 相关域名，确保图片和静态资源在 Windows 局域网环境下直连。
 */

function FindProxyForURL(url, host) {
    var proxy = "PROXY 192.168.0.2:7897";

    // 检查是否为知乎相关域名（包含 App 端常用静态资源）
    if (
        shExpMatch(host, "*.zhihu.com") ||
        shExpMatch(host, "*.zhimg.com") ||
        shExpMatch(host, "*.zhihu.io") ||      // 知乎短链接及部分内部接口
        shExpMatch(host, "zhihu-video.com") || // 知乎视频云
        shExpMatch(host, "*.vzuu.com")         // 知乎视频相关
    ) {
        return "DIRECT";
    }

    // 其他国内常用网站直连
    if (
        dnsDomainIs(host, "bilibili.com") ||
        dnsDomainIs(host, "baidu.com") ||
        dnsDomainIs(host, "qq.com") ||
        dnsDomainIs(host, "weibo.com") ||
        dnsDomainIs(host, "taobao.com") ||
        dnsDomainIs(host, "jd.com") ||
        dnsDomainIs(host, "douyin.com") ||
        dnsDomainIs(host, "kuaishou.com") ||
        dnsDomainIs(host, "163.com") ||
        dnsDomainIs(host, "sina.com.cn")
    ) {
        return "DIRECT";
    }

    // 局域网 IP 段直连
    if (isInNet(host, "127.0.0.0", "255.0.0.0") ||
        isInNet(host, "192.168.0.0", "255.255.0.0") ||
        isInNet(host, "10.0.0.0", "255.0.0.0")) {
        return "DIRECT";
    }

    // 检测代理主机是否可解析，不可解析则直连
    if (isResolvable("192.168.0.2")) {
        return proxy;
    }

    return "DIRECT";
}