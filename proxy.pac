function FindProxyForURL(url, host) {
    // 代理地址
    var proxy = "PROXY 192.168.0.2:7897";

    // 国内常用网站直连
    if (
        dnsDomainIs(host, "bilibili.com") ||
        dnsDomainIs(host, "zhihu.com") ||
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

    // 检测代理主机是否可解析
    if (isResolvable("192.168.0.2")) {
        return proxy;
    }

    // 如果不可解析（电脑关机或不在局域网），则直连
    return "DIRECT";
}
