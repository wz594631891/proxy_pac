function FindProxyForURL(url, host) {
    var proxy = "PROXY 192.168.0.2:7897";
    // 国内常用网站直连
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
        dnsDomainIs(host, "sina.com.cn") ||
        shExpMatch(host, "*.zhihu.com") ||   // 知乎主站及子域名
        shExpMatch(host, "*.zhimg.com")      // 知乎图床及静态资源
    ) {
        return "DIRECT";
    }
    if (shExpMatch(host, "*.zhimg.com")) { return "DIRECT"; }

    // 检测代理主机是否可解析
    if (isResolvable("192.168.0.2")) {
        return proxy;
    }

    return "DIRECT";
}
