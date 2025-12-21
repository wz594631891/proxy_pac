function FindProxyForURL(url, host) {
    var direct = "DIRECT";
    var proxy = "PROXY 110.42.36.9:8080"; // 你的代理服务器地址

    // --- 1. AI 服务类 ---
    // Gemini (你原有的)
    if (dnsDomainIs(host, "gemini.google.com") || 
        dnsDomainIs(host, "generativelanguage.googleapis.com") ||
        shExpMatch(host, "*.gemini.google.com") ||
        shExpMatch(host, "*.googleusercontent.com")) { // 用于加载图片/头像
        return proxy;
    }

    // OpenAI / ChatGPT
    if (dnsDomainIs(host, "openai.com") || 
        dnsDomainIs(host, "chatgpt.com") || 
        shExpMatch(host, "*.chatgpt.com") || 
        shExpMatch(host, "*.openai.com") ||
        dnsDomainIs(host, "oaistatic.com") ||
        dnsDomainIs(host, "oaiusercontent.com")) {
        return proxy;
    }

    // Claude (Anthropic)
    if (dnsDomainIs(host, "claude.ai") || 
        shExpMatch(host, "*.anthropic.com")) {
        return proxy;
    }

    // Copilot / Bing AI (你原有的)
    if (dnsDomainIs(host, "copilot.microsoft.com") ||
        dnsDomainIs(host, "sydney.bing.com") ||
        dnsDomainIs(host, "edgeservices.bing.com") ||
        shExpMatch(host, "*.copilot.microsoft.com")) {
        return proxy;
    }

    // --- 2. 开发者与技术类 (适合你的 Ultra7 办公/编程环境) ---
    if (dnsDomainIs(host, "github.com") || 
        shExpMatch(host, "*.githubusercontent.com") ||
        shExpMatch(host, "*.github.io") ||
        dnsDomainIs(host, "stackoverflow.com") ||
        dnsDomainIs(host, "docker.com") ||
        shExpMatch(host, "*.docker.io")) {
        return proxy;
    }

    // --- 3. 搜索与通用服务 ---
    if (dnsDomainIs(host, "google.com") || 
        shExpMatch(host, "*.google.com") ||
        shExpMatch(host, "*.gstatic.com") ||
        shExpMatch(host, "*.googleapis.com") ||
        dnsDomainIs(host, "youtube.com") ||
        shExpMatch(host, "*.youtube.com") ||
        shExpMatch(host, "*.ytimg.com")) {
        return proxy;
    }

    // --- 4. 社交与信息 ---
    if (dnsDomainIs(host, "twitter.com") || 
        dnsDomainIs(host, "x.com") ||
        dnsDomainIs(host, "wikipedia.org") ||
        shExpMatch(host, "*.wikipedia.org")) {
        return proxy;
    }

    // 默认：其他全部直连 (适合国内网站加速)
    return direct;
}