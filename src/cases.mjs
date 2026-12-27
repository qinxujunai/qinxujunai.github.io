// Three project pages, one each at /work/<slug>/ and /en/work/<slug>/.
// Every number has a source, noted next to it: a repository document, the resume, or src/stats.json ({ stat }).
// Section blocks the renderer understands: p, metrics, flow, scope, table, list, timeline, after.

const VF = 'https://github.com/qinxujunai/VoiceFlow';
const A2T = 'https://github.com/qinxujunai/Audio2Text';
const SIG = 'https://github.com/qinxujunai/ai-signal';

export const CASES = [
  // ───────────────────────── VoiceFlow ─────────────────────────
  // Sources: VoiceFlow README, docs/flagship-reliability-architecture.md, docs/decisions/ADR-001…005,
  // docs/model-strategy.md, docs/feedback-review-2026-07-28.md, docs/release-performance-evidence-2026-08-11.md,
  // docs/resource-profile-2026-07-28.md, docs/release-evidence-0.3.2/0.3.3/0.3.8.md,
  // docs/release-notes-0.3.9.md, docs/release-validation-0.3.9.md (822 tests, 2026-10-21),
  // docs/release-notes-0.3.10.md, docs/release-validation-0.3.10.md (829 tests; released 2026-10-22, tag c9df2cc),
  // docs/release-notes-0.3.12.md, docs/release-validation-0.3.12.md (926 tests; released 2026-11-03, tag fb1312c),
  // GitHub Releases page, counted 2026-11-07 with gh: 15 stable releases published by 2026-11-03 (17 entries incl. 2 pre-releases;
  // 18 version tags, v0.3.5 has no Release), requirements.lock (PySide6 6.11.1).
  {
    slug: 'voiceflow',
    kind: 'product',
    image: { key: 'site-voiceflow', mobile: 'site-voiceflow-m' },
    // Home page picture: the product itself (the capsule writing as you speak).
    shot: 'capsule',
    zh: {
      name: 'VoiceFlow',
      kind: '',
      title: '按住说话，松开，文字就出现在光标处。',
      sub: 'Windows 上的语音输入，全程在本机，不联网，不用登录。',
      card: 'Windows 上的语音输入，全部在自己的电脑上完成。',
      // Home page: one plain line (what it does for you) above the picture, plain facts below it.
      line: '按住 F2 说话，字直接打在光标处',
      note: 'Windows 语音输入 · 装好后断网也能用 · 免费开源',
      // The judgement behind it, for the home page (from the sections below).
      // v21: shown on the home page as 「靠得住，是因为」.
      why: '边说边出的字只是预览，最后的文字只认完整录音；剪贴板没核对过，就不算送达',
      // Why he built it, in his words (his answer, 2026-10-21). Shown on the home page under the picture.
      story: '我常对着 AI 一说就是十几分钟。用过的输入法，网一卡，整段话就没了；最后几句常常出不来；光标不在输入框，说完的话直接消失。所以我做了一个全在本机跑的工具，终稿识别会覆盖完整录音。',
      imageAlt: 'VoiceFlow 的网站：让想法成文。按住说话，松开成文。',
      facts: [
        ['角色', '独立开发：产品、设计、工程、发布'],
        ['时间', '2026.05 起'],
        ['形态', 'Windows 桌面应用，开源'],
        ['技术', 'Python · PySide6 · Sherpa-ONNX · SenseVoice · Zipformer'],
      ],
      links: [['打开 VoiceFlow', 'https://qinxujunai.github.io/VoiceFlow/'], ['下载 Windows 版', `${VF}/releases/latest`]],
      results: [
        { stat: 'stars', l: 'GitHub Star' },
        // v0.3.12: VoiceFlow docs/release-validation-0.3.12.md (same measurement script as v0.3.1, 2026-11-03).
        { v: '391 ms', l: '0–10 秒录音至发出粘贴指令，v0.3.12 测试第 95 百分位' },
        { v: '926 项', l: 'v0.3.12 自动化测试（2026-11-03）' },
        { v: '15 次', l: '截至 2026-11-03 的正式发布' },
      ],
      sections: [
        {
          h: '终稿识别覆盖完整录音',
          nav: '起因',
          p: [
            // His answer, 2026-10-21.
            '我用语音跟 AI 聊天、做开发，一说就是五六分钟，甚至十几分钟。',
            '试过的工具各有各的好：国外有能用 AI 校对的，要付费；国内的输入法识别得很好。但我碰到三个问题。第一，说完一结束，网一卡，整段话就没了。第二，最后几句常常识别不出来，可我要的是完整：说到最后一个字，就得出来最后一个字。第三，光标不在输入框里，说完的话直接消失。',
            '所以我想要一个全在本机跑的工具：终稿识别处理完整录音，并尝试将结果复制到剪贴板、保存到本地历史。识别或保存可能失败，部分应用需要手动粘贴。',
            '从 v0.3.12 起，按住 F2 或右 Ctrl 说话、松开结束，也保留轻按切换。',
          ],
        },
        {
          h: '快和准，分开做才不打架',
          nav: '快和准',
          p: [
            '边说边出字需要轻快的模型，想要准就必须听完整段话。VoiceFlow 把两件事彻底分开：小模型只往后追加已经稳下来的字，绝不闪来闪去回头改；你说话停顿时，后台已经悄悄把前文算好。一松手，精度更高的主模型读完整段录音，把终稿原地换上，草稿永远盖不掉终稿。',
            '眼前的细节同样克制：34 像素高的原生小胶囊逐字淡出，说快了会自动跟上节奏；停下后的前 0.35 秒画面干脆保持不动，免得每说一句短话都闪一下多余的转圈。',
          ],
          // 6 ms: VoiceFlow docs/release-performance-evidence-2026-08-11.md (v0.3.1, not re-measured since).
          // 391 / 493 ms: docs/release-validation-0.3.12.md, same script and buckets, re-measured 2026-11-03 for v0.3.12
          // (390.7 ms for 0–10 s, 493.3 ms for 120 s, P95; other builds were running, so the figures are conservative).
          metrics: [
            { v: '6 ms', l: '按下 F2，胶囊出现', g: 'v0.3.1 实测' },
            { v: '391 ms', l: '0–10 秒录音，停止到发出粘贴指令', g: 'v0.3.12 · 第 95 百分位' },
            { v: '493 ms', l: '两分钟录音，停止到发出粘贴指令', g: 'v0.3.12 · 第 95 百分位' },
          ],
        },
        {
          h: '没核对过，就不算送达',
          nav: '不丢字',
          p: [
            '发出粘贴指令不等于字进了输入框：窗口可能刚切走，剪贴板可能被别的程序占着。VoiceFlow 把每次说话当成一笔不能丢的账——录音一边识别一边在后台留底，只清掉多余控制符、绝不改写原意，写进剪贴板后再逐字读回核对，确认窗口没换才粘贴一次，绝不盲目重试。',
            '就算光标没停在输入框里，文字也已经稳稳留在剪贴板和本地历史里；没送到的录音留在这台电脑上，下次打开还能一键找回。',
            '2026 年 12 月，主线还加入了真实桌面实测：在很长的聊天页、电脑满载的情况下对着记事本和浏览器反复验。发现满载时系统常读不到输入框焦点，就改用窗口画面交叉确认，照样直接把字送进框里，剪贴板退作最后一道兜底。',
          ],
        },
        {
          h: '卡住一个，不拖垮全部',
          nav: '稳定',
          p: [
            '声卡驱动和识别模型都是原生代码，任何一个卡死，整个应用都可能没反应。所以录音、预览、识别各跑在一个受监督的进程里，有心跳、有超时；哪个卡住只重启哪个，热键照常响应。',
            '日常细节也按场景收口：本地词典维护专有名词与明确纠错；句末标点可按应用区分，聊天省去句号、写作保留标点，代码编辑器和终端默认保留原格式。',
          ],
        },
        {
          h: '架构',
          tech: true,
          flow: [
            { t: '界面进程（Qt）', n: ['所有操作走同一个入口', '全局热键 F2，先于模型启动', '原生绘制的录音胶囊', '交付与本地历史'] },
            { t: '三个受监督的子进程', n: ['录音进程：采集麦克风，同时留一份可恢复的录音', '预览进程：流式模型，边说边出字', '识别进程：SenseVoice 读完整段录音，出终稿'] },
            { t: '交付链', n: ['写入剪贴板，逐字回读核对', '复核停止那一刻的前台窗口', '只发一次 Ctrl+V，不盲目重试', '写进本地历史'] },
          ],
          after: [
            '每个子进程都有心跳、有界队列和强制结束路径。驱动或模型卡死，只重启那一个进程，界面和热键照常响应。',
            '每次听写都按 7 态可恢复事务执行（16 kHz / 16-bit 单声道每小时约 115 MB PCM；胶囊最多排队 256 字、显示 64 字、滞后超 600 ms 自动合并，保证长时间听写不拖垮界面）。停下的那一刻，先锁定最后一段声音，预览随即作废，终稿只认对完整录音的识别结果。文字在剪贴板里核对无误、写进历史，才算完成；没送到的录音留在本机，下次启动时提醒找回。',
          ],
        },
        {
          h: '模型与取舍',
          tech: true,
          table: {
            head: ['决定', '原因', '放弃的方案'],
            rows: [
              ['默认只带 SenseVoice Small int8', '同机四模型对比：SenseVoice 加载 1.77 s、中文 RTF 0.033、英文 0.036；Qwen3-ASR 0.6B int8 加载 5.05 s、中文 RTF 0.219 且输出繁体；Fun-ASR Nano 0.8B int8 出现病态单字输出直接淘汰；Whisper large-v3-turbo int8 中文 RTF 0.527、多出约 1 GB 权重仍没胜出', '在设置里堆一堆未过门禁的候选模型'],
              ['预览与终稿彻底拆轨，按 48 ms / 350 ms 控节奏', '流式预览只追加共同前缀、绝不改写已显示的字；停顿期间后台做 18 s 分段预缓存；停下后前 350 ms 画面静止，避免短句无意义闪圈', '单模型硬扛，或实时改写已显示的字'],
              ['按真实上屏结果验收，而不止核对剪贴板', '12 月实测发现长页面加 CPU 满载时焦点元素可能读不到；改用窗口快照判断避免误判切窗，满载时仍直接上屏、剪贴板作兜底，并用实际文字验证上屏', '发出 Ctrl+V 就当送达'],
              ['胶囊用 Qt 原生绘制，成功时不播「已完成」', '34 px 高的小胶囊不该带上整套 Chromium 运行时；文字已经出现在输入框里，再播确认动画只会显得更慢', '套网页渲染并每次弹确认动画'],
              ['纯本机离线，不接云端识别', '守住断网可用与隐私承诺；默认打包的模型权重固定版本并校验 SHA-256', '接云端 API 换取更大模型'],
            ],
          },
        },
        {
          h: '验证',
          tech: true,
          p: ['v0.3.1 在发布机上实测（Windows 11 · Ryzen 7 5800H）。每一档 20 个样本，数字是 95% 的情况都能做到的值：'],
          metrics: [
            { v: '6 ms', l: '按下 F2 到第一帧反馈', g: '门槛 ≤ 50 ms' },
            { v: '427 ms', l: '10 秒内的录音，停止到发出粘贴指令', g: '门槛 ≤ 500 ms' },
            { v: '541 ms', l: '两分钟录音，停止到发出粘贴指令', g: '门槛 ≤ 2.5 s' },
            { v: '1,024 MB', l: '安装后私有内存（v0.3.1）', g: '早期 1,324.6 MB' },
          ],
          list: [
            'v0.3.12 发布前用同一套测量重测（2026 年 11 月 3 日）：10 秒内的录音 391 ms，两分钟录音 493 ms；当时机器上还在跑别的构建，数字偏保守。',
            'v0.3.12 于 2026 年 11 月 3 日通过 926 项自动化测试；v0.3.3 时是 396 项。',
            '500 次录音生命周期，10,000 组随机的开始、停止、取消、退出序列，50,000 个异常文本模糊用例。',
            '从 v0.3.2 起，每个版本都附一份发布与验证记录。',
            '用户提过的 12 条反馈，每条都写下结论和理由：采纳、按门槛暂缓，或者拒绝。',
          ],
          after: ['这些是延迟和机制的证据，不是准确率。项目的规矩：没有足够的授权真实语料，就不对外宣称准确率。'],
        },
        {
          h: '历程',
          tech: true,
          timeline: [
            ['2026.05.23', '第一次提交'],
            ['2026.07.04', 'v0.1.0 发布'],
            ['2026.07.28', 'v0.2.0：逐条回应 12 条用户反馈'],
            ['2026.08.10', 'v0.3.0：可恢复的会话，交付前先核对剪贴板'],
            ['2026.08.25', 'v0.3.2：三个受监督的子进程，每版附发布证据'],
            ['2026.10.11', 'v0.3.8：原生胶囊'],
            ['2026.10.21', 'v0.3.9：设置只留一个保存入口，词典可以搜索、批量删除、撤销；822 项测试'],
            // VoiceFlow v0.3.10 (released 2026-10-22; docs/release-notes-0.3.10.md).
            ['2026.10.22', 'v0.3.10：设置界面按系统设置的样子重做；识别中的字逐个淡入，终稿原地替换草稿；829 项测试'],
            // VoiceFlow v0.3.11 (released 2026-10-28; docs/release-notes-0.3.11.md, 862 tests in AGENTS.md handoff log).
            ['2026.10.28', 'v0.3.11：说话停顿时先在后台识别，停下后出字更快；长句接缝不再重复字；胶囊展开更平滑；862 项测试'],
            // VoiceFlow v0.3.12 (released 2026-11-03; docs/release-notes-0.3.12.md, 926 tests in docs/release-validation-0.3.12.md).
            ['2026.11.03', 'v0.3.12：按住 F2 或右 Ctrl 说话，松开结束，轻按仍可切换；粘贴发出后胶囊直接收起；长句分段处少出多余的句号，词库术语能还原拆开的写法；926 项测试'],
            ['2026.12.08', '主线新增真实桌面「上屏探针」，修复长聊天页加满载 CPU 时误判切窗，实现满载直接上屏、剪贴板兜底'],
            ['2026.12.26', '主线升级为按窗口、焦点与实际文字验证上屏，并更新 Apple 芯片测试环境（待下版打包发布）'],
          ],
        },
        {
          h: '还差什么',
          nav: '还差什么',
          list: [
            '安装包还没有代码签名，Windows 会弹出安全提示。',
            '正式版目前支持 Windows 10 / 11；Apple 芯片测试环境已在主线更新，跨平台安装包尚未发布。',
            '两个离线模型常驻，私有内存约 1 GB；中英文准确率暂不做公开承诺，需等足够的授权真实语料后再评。',
            '公开下载的 v0.3.12 仍以剪贴板核对为主；长页面满载直接上屏与窗口、焦点、实际文字验真已并入主线，待下一正式版打包发布。',
          ],
        },
      ],
    },
    en: {
      name: 'VoiceFlow',
      kind: '',
      title: 'Hold a key, talk, let go, and the words appear at your cursor.',
      sub: 'Voice typing for Windows that runs entirely on the device: no internet, no account.',
      card: 'Voice typing for Windows, entirely on your own computer.',
      line: 'Hold F2, speak, and the words land at your cursor',
      note: 'Voice typing for Windows · Offline after install · Free, open source',
      why: 'The words you see while speaking are only a preview; the final text trusts the full recording alone, and nothing counts as delivered until the clipboard checks out',
      story: 'I often talk to an AI for ten minutes or more at a time. With the voice input I used, one network hiccup and the whole passage was gone; the last few sentences often never appeared; if the cursor wasn’t in a text box, everything I said simply vanished. So I built a tool that runs on my own computer and recognizes the complete recording for the final transcript.',
      imageAlt: 'The VoiceFlow website (in Chinese): let ideas take shape. Hold to speak, let go to write.',
      facts: [
        ['Role', 'Solo: product, design, engineering, release'],
        ['When', 'Since May 2026'],
        ['Form', 'Windows desktop app, open source'],
        ['Stack', 'Python · PySide6 · Sherpa-ONNX · SenseVoice · Zipformer'],
      ],
      links: [['Open VoiceFlow', 'https://qinxujunai.github.io/VoiceFlow/?lang=en'], ['Download for Windows', `${VF}/releases/latest`]],
      results: [
        { stat: 'stars', l: 'GitHub stars' },
        { v: '391 ms', l: 'Stop to paste dispatch, 0–10 s clips; v0.3.12, 95th percentile' },
        { v: '926', l: 'Tests on v0.3.12 (3 Nov 2026)' },
        { v: '15', l: 'Stable releases as of 3 Nov 2026' },
      ],
      sections: [
        {
          h: 'Final recognition processes the complete recording',
          nav: 'Why',
          p: [
            'I talk to AI by voice while I chat and build, often for five or six minutes at a time, sometimes more than ten.',
            'The tools I tried each had strengths: one from abroad could clean up text with AI, for a fee; the voice input on Chinese phones and PCs recognised speech well. But I kept hitting three problems. First, when I stopped, one network hiccup and the whole passage was gone. Second, the last few sentences often never appeared, when what I needed was all of it: the last word I say should be the last word on screen. Third, if the cursor wasn’t in a text box, everything I said simply vanished.',
            'So I wanted a tool that runs on my own computer: final recognition processes the full recording and tries to copy the result to the clipboard and save it in local history. Recognition or saving can fail, and some apps need a manual paste.',
            'Since v0.3.12, hold F2 or right Ctrl to speak and release to stop; tap-to-toggle still works.',
          ],
        },
        {
          h: 'Speed and accuracy, kept apart on purpose',
          nav: 'Speed',
          p: [
            'Live text calls for a light, fast model, while accuracy needs the whole recording. VoiceFlow keeps the two completely separate: the small model only appends words that have settled and never flickers back to rewrite them; during pauses, the background quietly prepares what came before. The moment you let go, the more accurate model reads the full recording and drops the final text straight into place. A draft can never overwrite the final.',
            'The on-screen pacing stays just as calm: the 34-pixel native capsule fades each character in smoothly and speeds up automatically when you talk fast; for the first 0.35 seconds after stopping, it stays completely still so short phrases never flash a pointless spinner.',
          ],
          metrics: [
            { v: '6 ms', l: 'F2 to the capsule on screen', g: 'Measured on v0.3.1' },
            { v: '391 ms', l: '0–10 s clips, stop to paste dispatch', g: 'v0.3.12 · 95th percentile' },
            { v: '493 ms', l: 'Two-minute clips, stop to paste dispatch', g: 'v0.3.12 · 95th percentile' },
          ],
        },
        {
          h: 'Not verified means not delivered',
          nav: 'Delivery',
          p: [
            'Sending a paste command does not guarantee the words arrived: the window may have switched, or another app may hold the clipboard. VoiceFlow treats every dictation like a record that cannot be lost—keeping a backup copy as you speak, stripping stray control characters without altering meaning, reading the clipboard back character by character, and pasting once only when the window still matches, never retrying blindly.',
            'Even when the cursor was not inside a text box, your words are already safely on the clipboard and in local history; any undelivered recording stays on this computer and can be recovered next time you open the app.',
            'In December 2026, real-desktop testing was added on long chat pages under heavy CPU load across Notepad and browsers. When focus info becomes unreadable under load, VoiceFlow cross-checks the window snapshot so direct insertion keeps working, leaving the clipboard as the final safety net.',
          ],
        },
        {
          h: 'One part stalls, the rest keeps going',
          nav: 'Stability',
          p: [
            'Audio drivers and speech models are native code; if either hangs, the whole app can freeze. So recording, preview and recognition each run in a supervised process with a heartbeat and a timeout. Whichever stalls is restarted on its own, and the hotkey keeps responding.',
            'Everyday details stay quiet too: a local dictionary handles proper nouns and explicit corrections, while end-of-sentence punctuation can follow the app—trimmed in chat, kept in writing, and left untouched in code editors and terminals.',
          ],
        },
        {
          h: 'How it’s built',
          tech: true,
          flow: [
            { t: 'UI process (Qt)', n: ['One entry point for every action', 'Global F2 hotkey, live before the models load', 'Natively painted recording capsule', 'Delivery and local history'] },
            { t: 'Three supervised workers', n: ['Recording: the microphone, plus a recoverable copy', 'Preview: a streaming model, text as you speak', 'Recognition: SenseVoice reads the whole clip for the final text'] },
            { t: 'Delivery chain', n: ['Write to the clipboard, read it back', 'Re-check the foreground window at stop', 'One Ctrl+V, never a blind retry', 'Save to local history'] },
          ],
          after: [
            'Every worker has a heartbeat, a bounded queue and a hard kill path. If a driver or model hangs, only that process restarts; the window and the hotkey keep responding.',
            'Every dictation runs as a 7-state recoverable transaction (16 kHz / 16-bit mono takes ~115 MB PCM per hour; the capsule caps at 256 queued and 64 visible characters, coalescing lag past 600 ms so long sessions never stall the UI). Stopping locks in the last bit of audio, drops the preview, and trusts only SenseVoice’s pass over the full recording. It counts as done only when the clipboard checks out and history is written; anything undelivered stays on the machine and is offered back at the next launch.',
          ],
        },
        {
          h: 'Models & trade-offs',
          tech: true,
          table: {
            head: ['Decision', 'Why', 'Given up'],
            rows: [
              ['Ship one final model: SenseVoice Small int8', 'Same-machine four-model test: SenseVoice loaded in 1.77 s (Chinese RTF 0.033, English 0.036); Qwen3-ASR 0.6B int8 took 5.05 s (Chinese RTF 0.219) and returned Traditional Chinese; Fun-ASR Nano 0.8B int8 produced pathological one-character output and was rejected; Whisper large-v3-turbo int8 ran at Chinese RTF 0.527 with ~1 GB extra weights without beating it', 'Bundling unpromoted experimental models in settings'],
              ['Separate preview and final, paced at 48 ms / 350 ms', 'Streaming preview appends only confirmed prefixes and never rewrites shown words; natural pauses warm 18 s background cache segments; holding still for 350 ms on stop avoids pointless spinners on short phrases', 'One model doing both jobs, or rewriting live text'],
              ['Verify actual on-screen insertion, not just the clipboard', 'December testing showed focus elements can time out on long pages under full CPU load; falling back to a window snapshot avoids false window-switch detections, keeps direct insertion working under load with the clipboard as fallback, and checks the actual text', 'Treating Ctrl+V dispatch as proof of delivery'],
              ['Native Qt capsule, no “Done” confirmation', 'A 34-pixel capsule should not carry a whole Chromium runtime; when the text is already in the box, confirming it again only feels slower', 'Web rendering and a confirmation animation every time'],
              ['Local-only, no online recognition', 'Keeps the offline and privacy promise intact; bundled model weights carry fixed revisions and SHA-256 verification', 'Cloud APIs for larger models'],
            ],
          },
        },
        {
          h: 'Evidence',
          tech: true,
          p: ['Measured for v0.3.1 on the release machine (Windows 11, Ryzen 7 5800H). 20 samples per bucket; each number holds in 95% of cases:'],
          metrics: [
            { v: '6 ms', l: 'F2 to first feedback', g: 'Gate ≤ 50 ms' },
            { v: '427 ms', l: 'Clips under 10 s, stop to paste dispatch', g: 'Gate ≤ 500 ms' },
            { v: '541 ms', l: 'Two-minute clips, stop to paste dispatch', g: 'Gate ≤ 2.5 s' },
            { v: '1,024 MB', l: 'Private memory after install (v0.3.1)', g: 'Earlier 1,324.6 MB' },
          ],
          list: [
            'Re-measured with the same script before v0.3.12 shipped (3 Nov 2026): 391 ms for clips under 10 s, 493 ms for two-minute clips; other builds were running on the machine, so the figures are conservative.',
            '926 automated tests passed for v0.3.12 on 3 Nov 2026, up from 396 at v0.3.3.',
            '500 recording lifecycles, 10,000 random start, stop, cancel and exit sequences, 50,000 malformed-text fuzz cases.',
            'Since v0.3.2, every release ships with a release and verification record.',
            'Twelve pieces of user feedback, each with a written decision and reason: adopted, deferred behind a gate, or declined.',
          ],
          after: ['This is evidence about latency and mechanics, not accuracy. The project’s rule: no accuracy claims without enough authorized real speech.'],
        },
        {
          h: 'Timeline',
          tech: true,
          timeline: [
            ['2026.05.23', 'First commit'],
            ['2026.07.04', 'v0.1.0 released'],
            ['2026.07.28', 'v0.2.0: a written answer to all 12 pieces of user feedback'],
            ['2026.08.10', 'v0.3.0: recoverable sessions; the clipboard is verified before delivery'],
            ['2026.08.25', 'v0.3.2: three supervised workers; evidence with every release'],
            ['2026.10.11', 'v0.3.8: native capsule'],
            ['2026.10.21', 'v0.3.9: one Save button in settings; a dictionary you can search, bulk-delete and undo; 822 tests'],
            ['2026.10.22', 'v0.3.10: settings redesigned after the system Settings app; words fade in as they’re recognised, and the final text replaces the draft in place; 829 tests'],
            ['2026.10.28', 'v0.3.11: recognition starts during a pause, so text arrives sooner after stopping; no repeated words at long-recording seams; a smoother capsule; 862 tests'],
            ['2026.11.03', 'v0.3.12: hold F2 or right Ctrl to speak and release to stop, and tap to toggle still works; the capsule fades once the paste is sent; fewer stray full stops where long dictation is joined, and split dictionary terms are restored; 926 tests'],
            ['2026.12.08', 'Main branch adds a real-desktop insertion probe, fixes false window-switch detections on long chat pages under full CPU load, and keeps direct insertion working with the clipboard as fallback'],
            ['2026.12.26', 'Main branch upgrades delivery verification to check window, focus and actual text, and updates the Apple Silicon test setup (pending next release)'],
          ],
        },
        {
          h: 'Still missing',
          nav: 'Still missing',
          list: [
            'The installer is not code-signed yet, so Windows shows a warning.',
            'Published releases support Windows 10 and 11; the Apple Silicon test setup is updated on main, with no cross-platform installer released yet.',
            'Keeping two offline recognizers resident takes about 1 GB of private memory; no public accuracy claims for Chinese or English until there is enough authorized real speech to measure.',
            'The released v0.3.12 verifies the clipboard first; direct insertion under load plus window, focus and actual-text verification are on main, pending the next packaged release.',
          ],
        },
      ],
    },
  },

  // ───────────────────────── AI Signal ─────────────────────────
  // Sources: ai-signal repository v3 (2026-10-20): README, scripts/prepare-digest.js, remix-digest.js, render.js,
  // .github/workflows/daily.yml; the first v3 issue (docs/archive/2026-10-20.html: 60 new items, 30 picked);
  // GitHub Actions history (last run of the old workflow 2026-07-22, state disabled_inactivity).
  // v4 (2026-10-22, commit 4647f40): README, scripts/sources.js, clock.js, daily.yml (04:07–09:47 queue, claim,
  // 09:35 collect, 10:00:00 send), scripts/test (7 tests); Actions history 2026-10-22 (09:41 cron started 14:32,
  // 10:17 cron 15:31); Reddit returns 403 to direct requests, so threads come via AINews (Latent Space RSS).
  // v4.1.0 (2026-10-23, GitHub Release; CHANGELOG.md): product site at the root, latest/, archive/, feed.xml (Atom, 30 issues),
  // MIT licence; scripts/test (8 tests).
  {
    slug: 'ai-signal',
    kind: 'product',
    image: { key: 'site-ai-signal', mobile: 'site-ai-signal-m' },
    // Home page picture: the 23 Oct issue itself (qinxujunai.github.io/ai-signal/latest/).
    shot: 'signal',
    zh: {
      name: 'AI Signal',
      kind: '',
      title: '每天上午一期，几分钟读完当天的 AI。',
      sub: '每天读一遍 X、Hacker News、论文和实验室博客，只留下值得看的，计划在北京时间 10:00 发出。',
      card: '它替我读 X、Hacker News、论文和各家博客，只留下值得看的。',
      line: '每天一期，值得看的 AI 消息，一页读完',
      note: '计划每天北京时间 10:00 发出 · 每条都附原文 · 往期都能翻',
      why: '模型只引用素材编号，程序按编号填回原文链接和热度',
      shotAlt: 'AI Signal 10 月 23 日那期：标题「OpenAI 估值目标下调至 1.25 万亿美元」，下面是 30 秒读完的三条',
      // His answer, 2026-10-21.
      story: 'AI 的消息每天成百上千。难的不是看到，是分清哪些可信、哪些值得看；GitHub 上的好项目，我也想第一时间知道它能解决什么问题。所以我让它每天替我读一遍。',
      imageAlt: 'AI Signal 的网站：AI 的消息每天成百上千，它替你读一遍，只留下值得看的；下面是最新一期的标题和三条要点',
      facts: [
        ['角色', '独立开发'],
        ['时间', '2026.05 起；v4 于 2026.10'],
        ['形态', '自动化工作流，开源'],
        ['技术', 'Node.js · GitHub Actions · DeepSeek · SMTP'],
      ],
      links: [['打开 AI Signal', 'https://qinxujunai.github.io/ai-signal/'], ['最新一期', 'https://qinxujunai.github.io/ai-signal/latest/']],
      results: [
        { v: '11 类', l: '信源' },
        // ai-signal git log: the daily 「AI Signal <date>」 web-edition commit, made right after the send. 10-23 to 11-08:
        // 16 of 17 at 10:00:03–10:00:04 Beijing; 11-03 at 10:14:00 (no scheduled run started that morning). Checked 2026-11-08.
        { v: '16 / 17 天', l: '10:00 准时发出，截至 2026-11-08' },
        { v: '0 条', l: '模型自己写的链接' },
        // scripts/prepare-digest.js keeps data/seen.json for 60 days.
        { v: '60 天', l: '发过的内容不再重复' },
      ],
      sections: [
        {
          h: '每天几百条，只留下会改变判断的',
          nav: '起因',
          p: [
            // His answer, 2026-10-21.
            'AI 的信息太多：推文、播客、博客、论文、GitHub，每天几百条。难的不是看到，是分清哪些来自可信的来源、哪些是真正有价值的，而不是噪音。GitHub 上的好项目，我也想第一时间知道它能解决什么问题。',
            '我觉得在 AI 时代，提出一个好问题会越来越重要；好问题背后是判断力，判断力靠长期吃进好的信息。所以我想要一位靠谱的编辑：每天替我读一遍，只留下会改变判断的内容，几分钟读完。',
          ],
        },
        {
          h: '链接和数字，模型一个都编不出来',
          nav: '反幻觉',
          p: [
            '让 AI 直接写网址和统计，迟早会混进看起来很真的假链接或错数字。AI Signal 把 11 类信源先统一编号，模型挑完内容后只能报编号，绝不许自己写网址；真正的原文链接和热度数字，全由程序按编号原样填回，同一条内容整期绝不重复。',
            '发出去之前还有一道硬性核验：文章里出现的每一个关键数字，程序都会回原始素材逐个对账，对不上直接拦下；「值得关注」「意义重大」「未来可期」这类 AI 空话一律禁止，头条也不许只看标题就瞎编。只要有一条没通过，宁可停发，绝不凑合。',
          ],
        },
        {
          h: '每天计划在 10:00 发出',
          nav: '准点',
          p: [
            // ai-signal CLAUDE.md 「不许回退的决定」 and CHANGELOG 2026-11-07 (闹钟: scripts/relay.js, environment daily-wake).
            'GitHub 的定时任务常常晚几个小时，有时整个上午一次都不启动：10-22 定在 09:41 的任务，14:32 才开始跑。所以每天发完，就用 GitHub 的等待计时器给第二天定一个约 08:10 的闹钟；凌晨四点起每 20 分钟一次的排队留作后备。谁先启动谁认领当天，09:35 读完、编好，等到 10:00:00 发出；其余的看到已经发过，就自己退出。',
            // ai-signal git log, see the results bar above.
            '10 月 23 日到 11 月 8 日的 17 天里，16 天在 10:00 发出；11 月 3 日上午的排队一次都没启动，晚到 10:14。闹钟是 11 月 7 日加上的。',
          ],
        },
        {
          h: '吸取三家所长，收成极简一页',
          nav: '设计',
          p: [
            '结构吸收了三家成熟英文简报各自最管用的做法：TLDR AI 的短句直连原文、The Rundown AI 头条固定写「发生了什么」和「为什么重要」、Techmeme 的多源合并与热度聚合（这里收束为最多三点的信号强度 ●●○）。版式对标 Apple 新闻邮件与 Stratechery：白底黑字，层级全靠字号、字重和留白，全期只留链接一种颜色。',
            '不用配外部平台密钥，打开即读，没有登录，也没有追踪像素；每天同步生成网页存档和 RSS，每条消息直连原文。',
          ],
        },
        {
          h: '架构',
          tech: true,
          flow: [
            { t: '唤醒', n: ['前一天发完，给今天定好约 08:10 的闹钟', '后备：北京时间 04:07 到 09:47，每 20 分钟排一次', '谁先启动谁认领当天，其余看到就退出'] },
            { t: '收集 · 09:35', n: ['X 上的 builder、播客（follow-builders）', 'OpenAI、Anthropic、DeepMind、Google AI、Qwen 等官方博客', 'Hacker News、Techmeme、Reddit（经 AINews 汇总）', '论文热榜、Hugging Face 热门模型、GitHub 趋势与正式发布、Product Hunt', '量子位、36氪', '去掉 60 天内发过的'] },
            { t: '编号', n: ['每条素材一个编号：H3、R1、M2…'] },
            { t: '编辑 · DeepSeek', n: ['按「三问」挑选，多来源合并', '只输出 JSON，只能引用编号'] },
            { t: '验稿与回填', n: ['代码按编号回填真实链接、分数与 star 数，规范化去重', '核对文中每个 ≥10 或小数数字是否原样出自同条素材正文', '拦截空话套话，强制头条必须有实质摘要而非仅靠标题', '任意一项未通过即 fail-closed 停发，保留当天素材与次日闹钟'] },
            { t: '送达 · 10:00', n: ['等到 10:00:00 发出，发之前再查一次今天发过没有', '邮件主题就是当天的标题', '同时发布网页版和往期'] },
          ],
          after: [
            '编辑标准写在提示词里，每条内容必须过三问：读者会因为这条信息做出不同的决策吗？这是新的事实，还是噪音？有没有具体的数字或名字？',
            '排版参照 Apple 的新闻邮件和 Stratechery：白底黑字，层级只靠字号、字重和留白，全期只有链接一种颜色。开头是期号、当天最重要的一件事和主编的一句话；头条写「为什么重要」；每条下面一行写分类、信号强度（●●○）、来源和讨论；之后是社区在聊、观点、新模型、新产品、论文、开源、快讯。',
            '信号强度：几个独立来源报道了同一件事，或者社区里讨论得有多热，最多三个点。',
          ],
        },
        {
          h: '模型与取舍',
          tech: true,
          table: {
            head: ['决定', '原因', '放弃的方案'],
            rows: [
              ['代码门禁 fail-closed：编号回填 + 数字同源核验', '模型不能写链接，所有 ≥10 或小数数字必须原样出自同条素材正文（排除点赞数和编号），每个链接规范化去重后可回查', '让模型直接写完再事后抽检'],
              ['每天发布一期网页版', '既是存档，也让定时任务不会因为 60 天无活动被暂停', '只发邮件，不留痕迹'],
              ['去掉 👍 / 👎 和追踪像素', '接收反馈的服务早已返回 404，留着就是坏链接', '假装有反馈回路'],
              ['Hacker News 改用 Algolia，按整词匹配', '旧做法只看首页 30 条，按子串匹配，「said」也会被当成 AI', '首页接口'],
              // ai-signal CLAUDE.md: of 22 scheduled runs a day only 3–5 start; the wait timer wakes on time without holding a machine.
              ['前一天定闹钟，凌晨排队作后备', '定时任务每天排 22 次，只启动 3 到 5 次；GitHub 的等待计时器到点就醒，等待时不占机器，不用另租服务器', '外部定时服务去触发'],
              ['Reddit 经 AINews 的每日汇总', '直接请求被 403；AINews 每天整理 Reddit 热帖，带讨论热度', '登录 Reddit 接口，要管账号和密钥'],
              ['用 DeepSeek 的 flash 模型，开启深度思考', 'deepseek-flash 替代已退役的 deepseek-chat；开深度思考先想清楚再按「选稿三问」挑，配合代码门禁兜住事实', '关掉深度思考换更快的回答'],
            ],
          },
        },
        {
          h: '验证',
          tech: true,
          list: [
            'v3 第一期（2026-10-20）从 60 条新内容里选出 30 条，自动发信，并发布网页版和往期。',
            // ai-signal@6912b37 scripts/editor.js, render.js and docs/archive/2026-12-{24,25,26}.html
            '三条速览分别对应头条和前两条要闻，点开就能看原文。引用了不存在的编号，整期都会被拦下。',
            '2026 年 12 月 24 至 26 日的三期缺了中文整理。我用当天的素材补齐了三期，并把发信条件改为先通过编辑检查。',
            '发过的链接记录 60 天，下一期不会重复。',
            // ai-signal scripts: `npm test`, 26 passed on 2026-12-26, commit 6912b37.
            '2026 年 12 月 26 日通过 26 项测试，覆盖信源解析、编号、中文速览、余额不足、订阅源和定时发送。',
            '准点：10 月 23 日到 11 月 8 日的 17 天里，16 天在 10:00 发出，只有 11 月 3 日晚到 10:14；同一早上排队的其他运行看到已发，自动退出，没有重复发（GitHub 运行记录和每天的网页版提交）。',
          ],
        },
        {
          h: '历程',
          tech: true,
          timeline: [
            ['2026.05', '第一版：follow-builders 的推文和播客，LLM 策展，邮件送达'],
            ['2026.05.22', 'v2：加入 Hacker News、ArXiv、GitHub、中文媒体'],
            ['2026.07.22', '最后一次自动发送；之后定时任务因 60 天无提交被暂停'],
            ['2026.10.20', 'v3：重写信源、编辑方式和排版，恢复每日发送'],
            ['2026.10.22', 'v4：10:00 整送达；加入 Techmeme、Reddit、热门模型、Product Hunt、Anthropic、Qwen、36氪；版式改成白底黑字，只留链接一种颜色'],
            ['2026.10.23', 'v4.1：有了自己的网站，打开先看到它是什么和最新一期的要点；加上 RSS、开源许可和版本发布'],
            // ai-signal CHANGELOG 2026-11-03 and 2026-11-07.
            ['2026.11.03', '更正第 15 期对一项研究结果和投资人估值判断的说法，更正说明留在那期网页上'],
            ['2026.11.07', '前一天定闹钟，10:00 不再只靠定时任务；修好 Reddit 信源，读不出时会报错；网站首页重做'],
            ['2026.12.26', '补齐第 66 至 68 期中文速览并隔离投递配置，发信前改为先过编辑验稿门禁（26 项自动化测试）'],
            ['2026.12.27', '按当天编号验稿并在剔除重复短讯后复查整期；早间验稿拦截停发时保留次日闹钟，允许核对原始素材后按时补发'],
          ],
        },
        {
          h: '还差什么',
          nav: '还差什么',
          list: [
            '推文、播客与 Reddit 仍依赖外部公开聚合源（follow-builders 与 AINews）；读不出时现在会报错拦截，但若上游停更，对应栏目会空缺。',
            '准点依靠前一天设好的等待闹钟；若闹钟未成功写入，会退回凌晨排队兜底，当天可能晚发。',
            '暂无读者反馈回路，编辑标准仍靠人工抽读持续迭代。',
            '编号回填能杜绝假链接，但极端情况下模型仍可能引错已有编号，或偶发偏评语化的措辞。',
          ],
        },
      ],
    },
    en: {
      name: 'AI Signal',
      kind: '',
      title: 'One issue each morning: the day’s AI in a few minutes.',
      sub: 'Every day it reads X, Hacker News, papers and lab blogs, keeps what’s worth reading, and aims to send it at 10:00 Beijing time.',
      card: 'It reads X, Hacker News, papers and lab blogs for me, and keeps what’s worth reading.',
      line: 'One daily issue, the AI news worth reading, on one page',
      note: 'Scheduled for 10:00 Beijing time daily · Every item links to its source · Full archive',
      why: 'The model cites item IDs. The code adds source links and engagement counts',
      shotAlt: 'The 23 Oct issue of AI Signal (in Chinese): the headline, then three items to read in 30 seconds',
      story: 'Hundreds of AI updates arrive every day. The hard part isn’t seeing them; it’s telling which are credible and which are worth reading. I also want to know about good GitHub projects early, and what problem each one solves. So it reads everything for me each morning.',
      imageAlt: 'The AI Signal website (in Chinese): it reads the day’s AI news for you and keeps what’s worth reading; below, the latest headline and three key points',
      facts: [
        ['Role', 'Built solo'],
        ['When', 'Since May 2026; v4 in Oct 2026'],
        ['Form', 'Automated workflow, open source'],
        ['Stack', 'Node.js · GitHub Actions · DeepSeek · SMTP'],
      ],
      links: [['Open AI Signal', 'https://qinxujunai.github.io/ai-signal/'], ['Latest issue', 'https://qinxujunai.github.io/ai-signal/latest/']],
      results: [
        { v: '11', l: 'Source types' },
        { v: '16 of 17', l: 'Days sent at 10:00, as of 8 Nov 2026' },
        { v: '0', l: 'Links written by the model' },
        { v: '60 days', l: 'Before anything repeats' },
      ],
      sections: [
        {
          h: 'Hundreds of items a day; only what would change a decision',
          nav: 'Why',
          p: [
            'There is too much AI news: posts, podcasts, blogs, papers, GitHub. Hundreds of items a day. The hard part isn’t seeing them; it’s telling which come from credible sources and which are worth anything, rather than noise. I also want to know about good GitHub projects early, and what problem each one solves.',
            'In the age of AI, asking a good question matters more and more; behind a good question is judgement, and judgement is built by taking in good information over a long time. So I wanted a dependable editor: someone who reads everything each day and keeps only what would change a decision, readable in a few minutes.',
          ],
        },
        {
          h: 'Neither links nor numbers can be invented',
          nav: 'Accuracy',
          p: [
            'Let an AI write URLs and figures freely and convincing fakes eventually slip through. AI Signal numbers every item across 11 source types first; the model may only cite IDs and never write a link of its own. Every real source URL and engagement count is filled back in by code, with no duplicates anywhere in the issue.',
            'Before anything goes out, a strict check verifies every key number against the original source text and blocks the issue if anything fails to match. Empty filler phrases are banned, and the lead story cannot be improvised from a bare headline. If even one rule fails, the issue holds rather than shipping sloppily.',
          ],
        },
        {
          h: 'Scheduled for 10:00 each day',
          nav: 'Timing',
          p: [
            'GitHub’s scheduler often runs hours late, and some mornings never starts at all: on 22 Oct the 09:41 job started at 14:32. So after each send, a GitHub wait timer sets an alarm for about 08:10 the next day; runs queued every 20 minutes from 4 a.m. stay as a backup. Whichever starts first claims the day, reads and edits at 09:35, and sends at 10:00:00. The others see it has gone out and stop.',
            'Of the 17 days from 23 Oct to 8 Nov, 16 went out at 10:00; on 3 Nov no queued run started that morning, and the issue went out at 10:14. The alarm was added on 7 Nov.',
          ],
        },
        {
          h: 'Best of three briefings, stripped to one page',
          nav: 'Design',
          p: [
            'The structure borrows the strongest single habit from three established English briefings: TLDR AI’s short lines linked straight to the source, The Rundown AI’s split of what happened and why it matters on the lead, and Techmeme’s multi-source clustering (distilled here into up to three signal dots ●●○). The layout follows Apple’s newsletters and Stratechery: black on white, hierarchy from size, weight and space alone, and one colour, for links.',
            'No external API keys to set up, no accounts, and no tracking pixels—just open and read. Every day publishes a web archive and RSS entry, with each item linked directly to its source.',
          ],
        },
        {
          h: 'How it’s built',
          tech: true,
          flow: [
            { t: 'Wake', n: ['After each send, an alarm is set for about 08:10 the next day', 'Backup: a run every 20 minutes from 04:07 to 09:47 Beijing', 'Whichever starts first claims the day; the rest stop'] },
            { t: 'Collect · 09:35', n: ['Builders on X and podcasts (follow-builders)', 'OpenAI, Anthropic, DeepMind, Google AI, Qwen and other lab blogs', 'Hacker News, Techmeme, Reddit (via AINews)', 'HF Daily Papers and trending models, GitHub Trending and releases, Product Hunt', 'QbitAI, 36Kr', 'Drop anything sent in the last 60 days'] },
            { t: 'Number', n: ['Every item gets an ID: H3, R1, M2…'] },
            { t: 'Edit · DeepSeek', n: ['Select by three questions, merge sources', 'JSON only, IDs only'] },
            { t: 'Verify & resolve', n: ['Code fills in real links, scores and stars by ID with canonical deduplication', 'Checks every number ≥ 10 or with a decimal appears verbatim in the cited source text', 'Blocks empty hype phrases and requires substantial source text for the lead', 'Any failure stops delivery (fail-closed), keeping the raw feed and next-day alarm'] },
            { t: 'Deliver · 10:00', n: ['Sent at 10:00:00, after checking once more that today hasn’t gone out', 'The subject line is the day’s headline', 'A web edition and archive go up the same day'] },
          ],
          after: [
            'The editorial standard lives in the prompt. Every item must pass three questions: Would the reader decide differently because of it? Is it a new fact or noise? Does it carry a concrete number or name?',
            'The layout follows Apple’s own newsletters and Stratechery: black type on white, hierarchy from size, weight and space alone, and one colour, for links. It opens with the issue number, the day’s one big thing and an editor’s line; the lead says why it matters; one line under every item gives its tag, signal strength (●●○), source and discussion; then community, voices, new models, new products, papers, open source and quick hits.',
            'Signal strength: how many independent sources covered the story, or how hot the discussion is, up to three dots.',
          ],
        },
        {
          h: 'Models & trade-offs',
          tech: true,
          table: {
            head: ['Decision', 'Why', 'Given up'],
            rows: [
              ['Fail-closed code gate: ID resolution + verbatim number check', 'The model never writes links; every number ≥ 10 or with a decimal must match the cited source text (excluding likes and IDs), with canonical URL deduplication', 'Letting the model write freely and spot-checking afterwards'],
              ['Publish a web edition every day', 'It is the archive, and it keeps the schedule from being paused after 60 quiet days', 'Email only, no trace'],
              ['Remove 👍 / 👎 and the tracking pixel', 'The feedback service had been returning 404; keeping them meant broken links', 'Pretending there is a feedback loop'],
              ['Hacker News through Algolia, whole-word matching', 'The old code read 30 front-page stories and matched substrings, so “said” counted as AI', 'The front-page API'],
              ['An alarm set the day before, with runs queued from before dawn as backup', 'Of 22 scheduled runs a day only 3 to 5 start; a GitHub wait timer wakes on time without holding a machine, with no server to rent', 'An external scheduler triggering the run'],
              ['Reddit through AINews’ daily recap', 'Direct requests get a 403; AINews collects the hottest threads every day, with their activity', 'Logging in to Reddit’s API, with an account and keys to manage'],
              ['DeepSeek’s flash model, with thinking on', 'deepseek-flash replaces the retired deepseek-chat; with thinking on it reasons before picking by the three editorial questions, backed by the code gate', 'Thinking off, for faster answers'],
            ],
          },
        },
        {
          h: 'Evidence',
          tech: true,
          list: [
            'The first v3 issue (2026-10-20) picked 30 of 60 new items, went out by email, and published a web edition and archive.',
            'The three takeaways link to the sources for the lead and the next two stories. An unknown ID blocks the issue.',
            'The issues from 24 to 26 December 2026 lacked Chinese summaries. I rebuilt all three from their original sources and made editorial checks a condition of delivery.',
            'Sent links are remembered for 60 days, so nothing repeats.',
            'On 26 December 2026, 26 tests passed, including source parsing, IDs, Chinese takeaways, low balance, feeds and scheduling.',
            'On time: of the 17 days from 23 Oct to 8 Nov, 16 went out at 10:00 Beijing time and only 3 Nov was late, at 10:14; other runs queued that morning saw the issue had gone out and stopped, so nothing was sent twice (GitHub run log and the daily web-edition commits).',
          ],
        },
        {
          h: 'Timeline',
          tech: true,
          timeline: [
            ['2026.05', 'First version: follow-builders posts and podcasts, LLM curation, email'],
            ['2026.05.22', 'v2: Hacker News, ArXiv, GitHub and Chinese media added'],
            ['2026.07.22', 'Last automatic send; the schedule was then paused after 60 days without commits'],
            ['2026.10.20', 'v3: new sources, editing and layout; daily sends restored'],
            ['2026.10.22', 'v4: on the hour at 10:00; Techmeme, Reddit, trending models, Product Hunt, Anthropic, Qwen and 36Kr added; black on white, one colour for links'],
            ['2026.10.23', 'v4.1: a website of its own that opens with what it is and the latest issue’s key points; RSS, an open-source licence and versioned releases'],
            ['2026.11.03', 'Issue 15’s account of a study’s result and of investors’ valuation views corrected, with the correction left visible on that issue’s page'],
            ['2026.11.07', 'An alarm set the day before, so 10:00 no longer rests on the scheduler alone; the Reddit source fixed, and it now reports when it reads nothing; a new homepage'],
            ['2026.12.26', 'Rebuilt issues 66 to 68 with Chinese takeaways and isolated delivery config; editorial checks became a required gate before sending (26 automated tests)'],
            ['2026.12.27', 'Validates drafts against same-day IDs and rechecks the full issue after dropping duplicate briefs; keeps the next-day alarm even when a morning check halts sending, allowing verified source drafts to ship on time'],
          ],
        },
        {
          h: 'Still missing',
          nav: 'Still missing',
          list: [
            'Posts, podcasts and Reddit still rely on public aggregators (follow-builders and AINews); failed reads now raise an error and halt the issue, though an upstream shutdown would leave those sections empty.',
            'Punctuality depends on the wait timer set the day before; if it fails to schedule, the queued morning runs take over and that day may go out late.',
            'There is no reader feedback loop yet; the editorial brief still evolves through manual review.',
            'ID resolution rules out fabricated links, though in edge cases the model can still cite an existing wrong ID or slip in evaluative phrasing.',
          ],
        },
      ],
    },
  },

  // ───────────────────────── 万象成文 ─────────────────────────
  // Sources: Audio2Text README (positioning, scope, platform table, live smoke 2026-08-11, loopback port + token,
  // SHA-256/SBOM/provenance), AGENTS.md (text priority, FastAPI, 521 KB → 2 KB, 30–40%), docs/transcription-benchmark.md,
  // docs/platform-benchmark-20261021.md (five platforms, 137/180, 4 timeouts; history),
  // v2.3.0 (released 2026-10-23, frozen a192250): docs/project-status.md, docs/release-2.3.0.md,
  // docs/platform-benchmark-20261022.md (same 60 links × 3 rounds: 141/180, 0 timeouts; installed app: a 2,804 s
  // Bilibili video gave text in 25.452 s, original video at 92.970 s; DASH-only background video was 854×462 vs 1280×692),
  // docs/ascend-accuracy-20261012.md (ASCEND, SenseVoice FP32 on CUDA: CER 9.31%, WER 23.34%, MER 15.52%; 72-clip
  // same-audio test vs Whisper medium; same-weight CPU/CUDA 12.65×), the live site's platform list (YouTube retired 2026-10-21).
  {
    slug: 'wanxiang',
    kind: 'product',
    image: { key: 'site-wanxiang', mobile: 'site-wanxiang-m' },
    // Real Bilibili podcast result; the home-page sequence replays the flow with a shortened wait.
    // v26.11 (2026-10-24): the home page shows the whole result page of a real run, on phones too (he: show the real
    // effect, 「让人一眼看得到效果」). v24 cropped one card of it on phones (a fragment); v26.1–26.10 showed the website.
    shot: 'site-prod-wanxiang',
    zh: {
      name: '万象成文',
      kind: '',
      title: '贴一个链接，拿回一篇文字。',
      sub: '视频、播客、图文链接，或本地音视频文件，都在你的 Windows 电脑上处理。',
      card: '视频、播客、图文都行。',
      line: '贴一个链接，拿回一篇文字',
      note: 'Windows 版 · B 站、小宇宙、公众号已验证 · 本机处理不用显卡',
      why: '能读字幕就不转写；AI 校对只提建议，原文一个字不动',
      shotAlt: '万象成文处理翁家翌访谈的结果：左边是转写出的正文，右边是视频画面',
      // His WeChat post the night he started (2026) and his answer (2026-10-21).
      story: '我想把一期两个小时的小宇宙播客转成文字，拿去跟 AI 聊。试了几个小程序，要么太长转不动，要么太贵。我不会写代码，那天晚上，还是按下了 Win+R。',
      imageAlt: '万象成文的网站：把视频、播客和图文，直接变成可用的文字与媒体。',
      facts: [
        ['角色', '独立开发'],
        ['时间', '2026'],
        ['形态', 'Windows 桌面应用'],
        ['技术', 'Tauri 2 · React · FastAPI · SenseVoice · Faster-Whisper · yt-dlp'],
      ],
      links: [['打开万象成文', 'https://qinxujunai.github.io/Audio2Text/'], ['下载 Windows 版', `${A2T}/releases/latest`]],
      results: [
        { v: '25 秒', l: '47 分钟视频出文字（实测）' },
        { v: '0 次', l: '超时；180 次中 141 次完整' },
        { v: '约 2 分钟', l: '普通 CPU 转写 1 小时音频' },
        // Replaces the installer download count (2026-11-08): 19 downloads says little about whether it works.
        // docs/platform-benchmark-20261022.md: B 站, 小宇宙, 抖音, 公众号, 小红书; 60 links × 3 rounds.
        { v: '5 个', l: '平台，60 条链接各跑 3 轮' },
      ],
      sections: [
        {
          h: '那天晚上，我按下了 Win+R',
          nav: '起因',
          p: [
            // His WeChat post the night he started (2026) and his answer (2026-10-21).
            '我常听小宇宙的播客，一期两三个小时，有的更长。有一期我觉得特别有价值，想转成文字，拿去跟 AI 聊。试了好几个小程序，要么时长太长转不动，要么收费太贵。',
            '我想，这功能用代码实现应该不难吧？可我不会写代码。命令行那个黑底白字的界面，光想想就觉得不是我能碰的世界。那天晚上我跟 AI 说：别给我列计划了，直接带我做。它说，第一步，按 Win+R。我按了。',
            '代码跑通、第一次找到我下载的那个音频文件时，我是真的开心，很具体的那种「我居然做到了」。那晚我在朋友圈写：今晚我上车了。',
            '后来它长成了现在的样子：给它一个链接或一个文件，拿回可用的文字和原始媒体。',
          ],
        },
        {
          h: '能省掉转写就不转写，选模型只认实测',
          nav: '模型',
          p: [
            '最快的转写，其实是不用转写。平台自带字幕或页面正文，就直接拿来用；抓小红书图文时直接读页面里的结构化信息，不用拉整张网页，数据量从 521 KB 压到 2 KB，省下三四成时间。确实需要语音识别时，全部在你自己的电脑上完成。',
            '选模型不看名气和参数量，只看同一批样本的真实表现：普通电脑不用显卡，默认模型 2 分钟就能转完 1 小时音频；同一批 72 段人工核对过的语音，它普通话错字率只有 12.75%、用时 23 秒，而更大的主流开源模型错字率 37.50%、跑了 138 秒。有 NVIDIA 显卡还能开启独立加速通道，绝不偷偷切回普通模式假装在加速。',
          ],
        },
        {
          h: '先给你文字，视频随后就到',
          nav: '先出文字',
          p: [
            '以前要先下完整段原视频才能转写，几百 MB 的大文件会把整件事拖到超时。现在把音轨与画轨拆开：先下轻音轨、马上出文字，后台再按 1280×692 原画质补齐原视频，拒绝拿 854×462 的低清分段流换速度。一段 47 分钟的 B 站视频，实测 25 秒出文字；改完后 60 条链接跑三轮，超时从 4 次降到 0 次。',
          ],
          // The app's own result page (Audio2Text docs/assets/result-video-desktop.png).
          shot: 'site-prod-wanxiang',
          shotAlt: '万象成文的结果页：左边是转写出的正文，可以复制、下载；右边是可以播放和下载的视频',
        },
        {
          h: '文件留在本地，原文一个字不动',
          nav: '校对',
          p: [
            '抓取和转写都在本机跑完，服务只对自己电脑开放、每次启动自动换新口令，安装包和运行组件都附带校验指纹，来源可查。',
            'AI 校对只在原文上下文里标出明显错别字，对数字和单位格外谨慎，你逐条确认后再另存一份校对版，原文一个字都不碰；太长的内容也能一键生成带原文出处的摘要，判断权始终留给你。',
          ],
        },
        {
          h: '架构',
          tech: true,
          flow: [
            { t: '桌面外壳', n: ['Tauri 2（Rust）+ React', '首次运行只准备必要组件，约 222 MB', '运行包校验 SHA-256'] },
            { t: '本地服务', n: ['FastAPI，随应用启动', '只监听随机的本机端口', '每次启动生成短期令牌', 'SSE 实时推送进度'] },
            { t: '取文字', n: ['平台字幕 → 页面正文 → 转写', '命中字幕或正文，就跳过转写', '视频先下音轨，马上出文字；原视频在后台补齐'] },
            { t: '转写', n: ['默认 SenseVoice，CPU 即可', '有 NVIDIA 显卡时可以走 CUDA', 'CPU 版和显卡版在不同进程里，互不干扰'] },
          ],
          after: ['抓取、字幕读取和离线转写都在本机完成。2026 年 12 月主线已并入 Apple Silicon Mac 适配，并将抓取与服务依赖更新至 yt-dlp 2026.12.6 及配套组件。'],
        },
        {
          h: '模型与取舍',
          tech: true,
          table: {
            head: ['决定', '原因', '放弃的方案'],
            rows: [
              ['模型晋级立硬门禁，不追参数量', '候选模型必须过 72 样本 / 4 小时 / 3 轮人工标注基准：混合错误率降 ≥ 8% 或 P95 RTF 提速 ≥ 25%（且混合错误率恶化 ≤ 0.5 个百分点）、峰值显存 ≤ 5.2 GB、模型文件 ≤ 2 GB、零失败才允许替换默认', '凭热门榜单或参数大小盲换模型'],
              ['CPU 跑 int8，CUDA 跑独立进程 FP32 且绝不静默回退', '两条路线独立进程隔离、互不干扰；显式启用 CUDA 若初始化失败直接报错，保证设备状态报告 100% 真实', '显卡报错时悄悄切回 CPU 假装加速'],
              ['能读字幕就不转写，小红书直读结构化数据', '跳过多余转写；结构化提取将单页传输从 521 KB 降到 2 KB，总耗时减少 30–40%', '所有内容一律抓整页或强行转写'],
              ['先出文字，后台按原画质补齐原视频', '消除 260 MB 样本导致的 4 次超时，同时守住 1280×692 原画质而不是 854×462 低清流', '等原视频下完再转写，或拿清晰度换速度'],
              ['默认 SenseVoice，按需切换千问离线模型', '普通 CPU 上 SenseVoice 最轻快；2026 年 12 月主线新增千问（Qwen3-ASR）离线模型下载与手动切换，并在保存和加载前逐文件验真，防止同时间戳覆盖误判', '绑死单一模型，或依赖云端转写接口'],
            ],
          },
        },
        {
          h: '历程',
          tech: true,
          // His answer, 2026-10-21.
          timeline: [
            ['第一步', '先在命令行里跑起来：装好 FFmpeg，下载转写模型，直到第一次转出文字'],
            ['第二步', '给它一个好用的界面，参照苹果的设计来做'],
            ['第三步', '小红书等平台的图片和文字也能抓，下载原图原视频，不带平台水印'],
            ['之后', '一遍遍地改，直到稳定可用'],
            // Audio2Text v2.3.0, released 2026-10-23.
            ['2026.10.23', 'v2.3.0：AI 校对、显卡加速、处理时显示还要多久；视频先出文字，原视频后台补齐'],
            // Audio2Text v2.3.1 (2026-10-27, docs/platform-benchmark-20261027.md) and v2.3.2 (2026-10-28, docs/project-status.md).
            ['2026.10.27', 'v2.3.1：抓取组件 yt-dlp 更新；同一批 60 条链接重跑三轮，结果和 2.3.0 相同'],
            ['2026.10.28', 'v2.3.2：结果页可以手动生成 AI 摘要，附上原文依据，单独保存，不改原文'],
            ['2026.12.08', 'Apple Silicon Mac 适配并入主线，补齐上下文对照校对与窗口生命周期；抓取与服务依赖升至 yt-dlp 2026.12.6 及配套组件'],
            ['2026.12.26', '主线新增千问（Qwen3-ASR）离线模型下载与手动切换，保存与加载前逐文件验真，并固定 Tauri 清单换行防打包指纹变化'],
          ],
        },
        {
          h: '验证',
          tech: true,
          list: [
            '2026-08-11 用真实样本跑了一轮线上冒烟测试：B 站、小宇宙、抖音、公众号通过；小红书一篇 15 张图、14 个 Live 片段的图文通过。',
            '2026-10-21：5 个平台、60 条链接，各跑 3 轮。180 次里 137 次完整拿到结果，4 次超时，所以 2.3 那时没有发布。',
            '2026-10-22，改完后用同一批链接重跑 3 轮：141 次完整，0 次超时。B 站 57/57、公众号 30/30、小宇宙 27/30、抖音 24/30、小红书 3/33；失败全部留在分母里。',
            '准确率：在公开语料 ASCEND（香港的中英双语对话，人工标注）上，显卡版 SenseVoice 的普通话字错误率 9.31%、英文词错误率 23.34%、中英混说 15.52%（5,735 段，各跑 3 轮）。',
            '从 v2.3.0 起，每一版安装包都先在他的电脑上、再在一台全新的 Windows 上验收；发布的就是验收过的同一个文件，从它的网站下载后核对 SHA-256 一致。',
            '每个平台的状态都公开写在说明页，标明最近一次验证的日期，不当作永久承诺。',
            '安装包、运行包和发布产物都提供 SHA-256；GitHub Actions 同时生成 SBOM 和构建来源证明。',
          ],
        },
        {
          h: '还差什么',
          nav: '还差什么',
          list: [
            '安装包还没有代码签名，Windows 会弹出安全提示。',
            '跨平台提取受限于各平台公开接口与旧链接参数，部分失效或受限链接仍无法读取；英文、方言与强背景音场景的识别准确率还有提升空间，CPU 权重也尚未做与显卡版同规模的公开语料测评。',
            '公开安装包目前仅提供 Windows 版；Apple Silicon Mac 适配与千问离线模型已并入主线，待本机基准测试与正式打包发布。',
          ],
        },
      ],
    },
    en: {
      name: 'Wanxiang',
      kind: '',
      title: 'Paste a link, get the text back.',
      sub: 'Videos, podcasts, articles or local recordings, handled on the device by a Windows app.',
      card: 'Videos, podcasts and articles all work.',
      line: 'Paste a link. Get the text back',
      note: 'For Windows · Tested on Bilibili, Xiaoyuzhou and WeChat articles · Runs locally, no GPU',
      why: 'If there are subtitles it skips transcription; AI proofreading only suggests, and the original is never touched',
      shotAlt: 'Wanxiang processing a Mandarin podcast: transcribed text on the left and the video on the right',
      story: 'I wanted to turn a two-hour podcast episode into text so I could discuss it with an AI. The apps I tried either couldn’t handle the length or cost too much. I couldn’t code. That night I pressed Win+R anyway.',
      imageAlt: 'The Wanxiang website (in Chinese): turn videos, podcasts and articles into usable text and media.',
      facts: [
        ['Role', 'Built solo'],
        ['When', '2026'],
        ['Form', 'Windows desktop app'],
        ['Stack', 'Tauri 2 · React · FastAPI · SenseVoice · Faster-Whisper · yt-dlp'],
      ],
      links: [['Open Wanxiang', 'https://qinxujunai.github.io/Audio2Text/'], ['Download for Windows', `${A2T}/releases/latest`]],
      results: [
        { v: '25 s', l: 'Text from a 47-minute video (measured)' },
        { v: '0', l: 'Timeouts; 141 of 180 runs complete' },
        { v: '~2 min', l: 'An hour of audio on an ordinary CPU' },
        { v: '5', l: 'Platforms; 60 links, three runs each' },
      ],
      sections: [
        {
          h: 'That night, I pressed Win+R',
          nav: 'Why',
          p: [
            'I listen to podcasts on Xiaoyuzhou; an episode runs two or three hours, sometimes longer. One felt so valuable that I wanted it as text, to discuss with an AI. The apps I tried either couldn’t handle the length or cost too much.',
            'Surely this couldn’t be hard to do in code? But I couldn’t code. The black-and-white command line felt like a world I wasn’t allowed into. That night I told the AI: skip the study plan, just walk me through it. It said: step one, press Win+R. I pressed it.',
            'When the code first ran and found the audio file I had downloaded, I was genuinely happy, the very specific kind of “I actually did it”. That night I posted: tonight, I got on the train.',
            'It has since grown into what it is now: give it a link or a file, and get usable text and the original media back.',
          ],
        },
        {
          h: 'Skip transcription first; pick models by real tests',
          nav: 'Models',
          p: [
            'The fastest transcription is the one you skip. When platform subtitles or page text already exist, Wanxiang uses them straight away; on Xiaohongshu it reads structured data instead of downloading the full page, cutting transfer from 521 KB to 2 KB and saving 30–40% of the time. When speech recognition is needed, it runs on your own computer.',
            'Models are chosen by real side-by-side tests rather than hype or size. On an ordinary laptop without a GPU, the default model finishes an hour of audio in about two minutes; across the same 72 human-checked clips it scored a 12.75% Mandarin error rate in 23 seconds, versus 37.50% in 138 seconds for a larger mainstream open-source model. With an NVIDIA GPU you can turn on a dedicated acceleration path that fails clearly instead of quietly falling back to CPU.',
          ],
        },
        {
          h: 'The text first, the video right behind',
          nav: 'Text first',
          p: [
            'It used to download the whole original video before transcribing, and a few hundred megabytes could stall the job until it timed out. Now audio and video split apart: it fetches the light audio track to deliver text immediately, then fills in the full 1280×692 original video in the background instead of settling for an 854×462 split stream. A 47-minute Bilibili video yields text in 25 seconds; across 60 links and three rounds, timeouts dropped from 4 to 0.',
          ],
          shot: 'site-prod-wanxiang',
          shotAlt: 'The Wanxiang result page (in Chinese): the transcribed text on the left, ready to copy or download; the playable video on the right',
        },
        {
          h: 'Files stay local; the original stays untouched',
          nav: 'Editing',
          p: [
            'Fetching and transcription happen on your machine, the local service accepts only this computer with a fresh token on every launch, and installers and runtime packs include checksums so every file is verifiable.',
            'AI proofreading highlights only clear typos in context and treads carefully around numbers and units; a separate proofread copy is saved only after you confirm each change, leaving the original untouched. Long transcripts can also generate a sourced summary on demand, keeping the final call in your hands.',
          ],
        },
        {
          h: 'How it’s built',
          tech: true,
          flow: [
            { t: 'Desktop shell', n: ['Tauri 2 (Rust) + React', 'First run fetches only what it needs, about 222 MB', 'Runtime packs verified by SHA-256'] },
            { t: 'Local service', n: ['FastAPI, launched with the app', 'Listens only on a random local port', 'A short-lived token per launch', 'Progress streamed over SSE'] },
            { t: 'Get the text', n: ['Platform subtitles → page text → transcription', 'If subtitles or text exist, skip transcription', 'Video: fetch the audio first and deliver the text; the original video follows in the background'] },
            { t: 'Transcribe', n: ['SenseVoice on CPU by default', 'CUDA on an NVIDIA GPU, when there is one', 'CPU and GPU runtimes in separate processes'] },
          ],
          after: ['Fetching, subtitle reading and offline transcription all run locally. In December 2026 the main branch merged Apple Silicon Mac support and updated extraction dependencies to yt-dlp 2026.12.6 and its companion stack.'],
        },
        {
          h: 'Models & trade-offs',
          tech: true,
          table: {
            head: ['Decision', 'Why', 'Given up'],
            rows: [
              ['Hard benchmark gates for model promotion', 'A candidate must pass 72 clips / 4 hours / 3 rounds of human references: ≥ 8% lower mixed error or ≥ 25% faster P95 RTF (mixed error ≤ +0.5 pp), ≤ 5.2 GB VRAM, ≤ 2 GB model size, and zero failures before replacing the default', 'Chasing leaderboards or parameter counts'],
              ['int8 on CPU, isolated FP32 CUDA with no silent fallback', 'The two runtimes live in separate processes; an explicit CUDA launch fails loudly if initialization breaks so reported device status stays truthful', 'Silently falling back to CPU while pretending GPU ran'],
              ['Subtitles first; structured data on Xiaohongshu', 'Skips redundant transcription; reading structured page data cut transfer from 521 KB to 2 KB and total time by 30–40%', 'Fetching full HTML or transcribing everything blindly'],
              ['Text first, full-quality video in the background', 'Eliminated 4 timeouts caused by a 260 MB pre-download while keeping 1280×692 original resolution instead of an 854×462 split stream', 'Waiting for the full video, or trading resolution for speed'],
              ['SenseVoice by default, with optional offline Qwen3-ASR', 'SenseVoice stays fast on an ordinary CPU; in December 2026 the main branch added optional offline Qwen3-ASR download and manual switching, verifying every file before save and load to avoid same-timestamp overwrite mistakes', 'Locking into one model or relying on a cloud transcription API'],
            ],
          },
        },
        {
          h: 'Timeline',
          tech: true,
          timeline: [
            ['Step 1', 'Get it running in the command line: install FFmpeg, download a transcription model, until the first text came out'],
            ['Step 2', 'Give it a good interface, modelled on Apple’s design'],
            ['Step 3', 'Pull images and text from Xiaohongshu and other platforms too, without their watermarks'],
            ['Since', 'Rework it again and again until it was stable'],
            ['2026.10.23', 'v2.3.0: AI proofreading, GPU acceleration, an estimate of the time left; video text first, the original in the background'],
            ['2026.10.27', 'v2.3.1: yt-dlp updated; the same 60 links rerun three times, with the same results as 2.3.0'],
            ['2026.10.28', 'v2.3.2: an AI summary on request, with the source passages, saved separately from it'],
            ['2026.12.08', 'Apple Silicon Mac support merged to main with in-context proofreading and window lifecycle polish; extraction and server dependencies updated to yt-dlp 2026.12.6 and its companion stack'],
            ['2026.12.26', 'Main branch adds optional offline Qwen3-ASR download and manual switching, verifies every file before save and load, and pins Tauri manifest line endings to keep source fingerprints stable'],
          ],
        },
        {
          h: 'Evidence',
          tech: true,
          list: [
            'A live smoke test with real samples on 2026-08-11: Bilibili, Xiaoyuzhou, Douyin and WeChat articles passed; a Xiaohongshu post with 15 images and 14 Live clips passed.',
            '2026-10-21: five platforms, 60 links, three rounds each. 137 of 180 runs delivered in full and 4 timed out, so 2.3 was held back.',
            '2026-10-22, after the fixes, the same links over three rounds: 141 delivered in full, no timeouts. Bilibili 57/57, WeChat 30/30, Xiaoyuzhou 27/30, Douyin 24/30, Xiaohongshu 3/33; every failure stays in the count.',
            'Accuracy: on the public ASCEND corpus (hand-transcribed Hong Kong conversations in Chinese and English), the GPU build of SenseVoice scored a Mandarin character error rate of 9.31%, an English word error rate of 23.34% and 15.52% on mixed speech (5,735 clips, three rounds each).',
            'From v2.3.0 on, every installer is accepted on his own PC and then on a clean Windows machine; the file released is that same file, and a download from the website matches its SHA-256.',
            'Each platform’s status is published with the date of its last check, not as a permanent promise.',
            'Installers, runtime packs and release files all carry SHA-256; GitHub Actions also produces an SBOM and build provenance.',
          ],
        },
        {
          h: 'Still missing',
          nav: 'Still missing',
          list: [
            'The installer is not code-signed yet, so Windows shows a warning.',
            'Cross-platform extraction depends on each platform’s public endpoints and link parameters, so some expired or restricted links still cannot be read. English, dialect and heavy-background-audio accuracy still have room to improve, and the CPU weights have not yet been benchmarked at the same scale as the GPU build.',
            'Published installers are Windows only; Apple Silicon Mac support and offline Qwen3-ASR are on main, pending local benchmarks and packaged release.',
          ],
        },
      ],
    },
  },

];
