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
          h: '快和准，交给两个模型',
          nav: '快和准',
          p: [
            '边说边出字，需要一个流式小模型，可它不够准；准的模型，要等完整的录音。VoiceFlow 两个都用：小模型让你看着字一个个出来，停下的那一刻，SenseVoice 读完整段录音写出终稿，原地替换草稿。预览永远盖不掉终稿。',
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
            '按下 Ctrl+V 不等于文字到了：窗口可能换了，剪贴板可能被别的程序占着。VoiceFlow 先把文字写进剪贴板、逐字读回核对，再确认停下那一刻的前台窗口，只粘贴一次，不盲目重试。',
            '光标不在输入框里，文字也已经在剪贴板和本地历史里；没送到的录音留在这台电脑上，下次打开时提醒你找回。',
          ],
        },
        {
          h: '卡住一个，不拖垮全部',
          nav: '稳定',
          p: [
            '声卡驱动和识别模型都是原生代码，任何一个卡死，整个应用都可能没反应。所以录音、预览、识别各跑在一个受监督的进程里，有心跳、有超时；哪个卡住只重启哪个，热键照常响应。',
          ],
        },
        {
          h: '边界',
          tech: true,
          scope: {
            do: ['快捷键触发的日常输入', '中文、英文和中英混说', '本机识别，安装后离线可用，无需登录', '自定义术语和明确纠错'],
            dont: ['会议记录和说话人区分', '靠云端改写、润色', '没有足够语料之前，宣称准确率优于其他产品'],
          },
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
            '每次听写都可以恢复。停下的那一刻，先锁定最后一段声音，预览随即作废，终稿只认对完整录音的识别结果。文字在剪贴板里核对无误、写进历史，才算完成；没送到的录音留在本机，下次启动时提醒找回。',
          ],
        },
        {
          h: '取舍',
          tech: true,
          table: {
            head: ['决定', '原因', '放弃的方案'],
            rows: [
              ['默认只带 SenseVoice 一个终稿模型', '同机、中英各一条公开样本上，它最快，也没有输；Qwen3-ASR 输出了繁体，Whisper 多出约 1 GB 却没有更好', '让用户在设置里自己挑模型'],
              ['预览和终稿分开', '流式模型负责“快”，完整音频负责“准”，预览永远不能覆盖终稿', '一个模型同时管两件事'],
              ['不接在线识别', '它会打破“离线”这个承诺', '更多模型、更高的上限'],
              ['成功时不弹“已完成”', '文字已经出现在输入框里，再确认一次只会显得更慢', '每次都播一段确认动画'],
              ['胶囊改用 Qt 原生绘制', '一个 34 px 高的小胶囊，不该带上整套 Chromium 运行时', '更省事的网页渲染'],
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
            ['2026.12.26', '主线支持长页面满载直接上屏（剪贴板作兜底），按窗口、焦点与实际文字验证上屏，并更新 Apple 芯片测试环境（待下版打包发布）'],
          ],
        },
        {
          h: '还差什么',
          nav: '还差什么',
          list: [
            '安装包还没有代码签名，Windows 会弹出安全提示。',
            '正式版只支持 Windows 10 / 11。',
            '中文、英文和混说的准确率还没有公开结论，要等足够的真实语料。',
            '两个识别模型常驻，私有内存约 1 GB，仍然是一笔不小的成本。',
            '已发布的 v0.3.12 仍以剪贴板核对为主；主线已实现按窗口、焦点与实际文字验证上屏，待下一正式版打包发布。',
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
          h: 'Speed and accuracy, split between two models',
          nav: 'Two models',
          p: [
            'Text that appears as you speak needs a small streaming model, which is not accurate enough; the accurate model needs the whole recording. VoiceFlow uses both: the small one lets you watch the words arrive, and the moment you stop, SenseVoice reads the full recording and writes the final text in place of the draft. The preview can never overwrite the final.',
          ],
          metrics: [
            { v: '6 ms', l: 'F2 to the capsule on screen', g: 'Measured on v0.3.1' },
            { v: '391 ms', l: '0–10 s clips, stop to paste dispatch', g: 'v0.3.12 · 95th percentile' },
            { v: '493 ms', l: 'Two-minute clips, stop to paste dispatch', g: 'v0.3.12 · 95th percentile' },
          ],
        },
        {
          h: 'Not checked means not delivered',
          nav: 'No lost words',
          p: [
            'Pressing Ctrl+V is not the same as delivering text: the window may have changed, another program may hold the clipboard. VoiceFlow writes the text to the clipboard, reads it back to check, confirms the window that was in front when you stopped, and pastes once, never blindly again.',
            'If the cursor was not in a text box, the words are already on the clipboard and in local history; a recording that was not delivered stays on this computer and is offered back the next time you open it.',
          ],
        },
        {
          h: 'One part stalls, the rest keeps going',
          nav: 'Stability',
          p: [
            'Audio drivers and speech models are native code; if either hangs, the whole app can freeze. So recording, preview and recognition each run in a supervised process with a heartbeat and a timeout. Whichever stalls is restarted on its own, and the hotkey keeps responding.',
          ],
        },
        {
          h: 'Scope',
          tech: true,
          scope: {
            do: ['Everyday input from a hotkey', 'Chinese, English and both mixed', 'On-device recognition, offline after install, no account', 'Custom terms and explicit corrections'],
            dont: ['Meeting notes or speaker separation', 'Cloud rewriting or polishing', 'Claims of beating other products before there is enough speech data'],
          },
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
            'Every dictation can be recovered. Stopping locks in the last bit of audio, drops the preview, and trusts only SenseVoice’s pass over the full recording. It counts as done only when the clipboard checks out and history is written; anything undelivered stays on the machine and is offered back at the next launch.',
          ],
        },
        {
          h: 'Trade-offs',
          tech: true,
          table: {
            head: ['Decision', 'Why', 'Given up'],
            rows: [
              ['Ship one final model: SenseVoice', 'On one public Chinese and one English sample on the same machine, it was fastest and lost nothing; Qwen3-ASR returned Traditional Chinese, Whisper added about 1 GB without doing better', 'A model picker in settings'],
              ['Separate preview from final text', 'The streaming model is for speed, the full recording is for accuracy, and the preview may never overwrite the final', 'One model doing both jobs'],
              ['No online recognition', 'It would break the promise of working offline', 'More models and a higher ceiling'],
              ['No “Done” on success', 'The text is already in the box; confirming it again only makes it feel slower', 'A confirmation animation every time'],
              ['Paint the capsule natively in Qt', 'A 34-pixel capsule should not carry a whole Chromium runtime', 'The convenience of web rendering'],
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
            ['2026.12.26', 'Main branch adds direct insertion under heavy load (clipboard as fallback), verifies delivery by window, focus and actual text, and updates the Apple Silicon test setup (pending next release)'],
          ],
        },
        {
          h: 'Still missing',
          nav: 'Still missing',
          list: [
            'The installer is not code-signed yet, so Windows shows a warning.',
            'The release supports Windows 10 and 11 only.',
            'No public accuracy figures for Chinese, English or mixed speech until there is enough real speech to measure.',
            'Keeping two recognizers resident costs about 1 GB of private memory.',
            'The released v0.3.12 verifies the clipboard first; window, focus and actual-text verification are on main, pending the next packaged release.',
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
          h: '模型写不出一个假链接',
          nav: '不造假',
          p: [
            '模型会编。让它自己写链接和数字，迟早会出现一个看起来很真的假链接。所以每条素材先编号，模型只能引用编号；链接、分数和 star 数由程序按编号填回，编号对不上就退回检查。',
          ],
        },
        {
          h: '每天计划在 10:00 发出',
          nav: '发送时间',
          p: [
            // ai-signal CLAUDE.md 「不许回退的决定」 and CHANGELOG 2026-11-07 (闹钟: scripts/relay.js, environment daily-wake).
            'GitHub 的定时任务常常晚几个小时，有时整个上午一次都不启动：10-22 定在 09:41 的任务，14:32 才开始跑。所以每天发完，就用 GitHub 的等待计时器给第二天定一个约 08:10 的闹钟；凌晨四点起每 20 分钟一次的排队留作后备。谁先启动谁认领当天，09:35 读完、编好，等到 10:00:00 发出；其余的看到已经发过，就自己退出。',
            // ai-signal git log, see the results bar above.
            '10 月 23 日到 11 月 8 日的 17 天里，16 天在 10:00 发出；11 月 3 日上午的排队一次都没启动，晚到 10:14。闹钟是 11 月 7 日加上的。',
          ],
        },
        {
          h: '白底黑字，一页读完',
          nav: '版式',
          p: [
            '排版参照 Apple 的新闻邮件和 Stratechery：白底黑字，层级只靠字号、字重和留白，全期只有链接一种颜色。开头是当天最重要的一件事和三条「30 秒读完」，每条下面一行写着来源、讨论和信号强度。',
          ],
        },
        {
          h: '边界',
          tech: true,
          scope: {
            do: ['聚合公开信源', '按写死的编辑标准挑选、合并、改写', '每天一封邮件、一期网页版和 RSS，每条都附原文'],
            dont: ['需要 X、YouTube 的 API key', '做 App 和账号体系', '追踪读者：没有像素，没有点击统计'],
          },
        },
        {
          h: '架构',
          tech: true,
          flow: [
            { t: '唤醒', n: ['前一天发完，给今天定好约 08:10 的闹钟', '后备：北京时间 04:07 到 09:47，每 20 分钟排一次', '谁先启动谁认领当天，其余看到就退出'] },
            { t: '收集 · 09:35', n: ['X 上的 builder、播客（follow-builders）', 'OpenAI、Anthropic、DeepMind、Google AI、Qwen 等官方博客', 'Hacker News、Techmeme、Reddit（经 AINews 汇总）', '论文热榜、Hugging Face 热门模型、GitHub 趋势与正式发布、Product Hunt', '量子位、36氪', '去掉 60 天内发过的'] },
            { t: '编号', n: ['每条素材一个编号：H3、R1、M2…'] },
            { t: '编辑 · DeepSeek', n: ['按「三问」挑选，多来源合并', '只输出 JSON，只能引用编号'] },
            { t: '回填', n: ['代码按编号填回链接、分数、star 数', '核对每个编号和三条中文速览', '编辑未通过就暂停发信，保留当天素材'] },
            { t: '送达 · 10:00', n: ['等到 10:00:00 发出，发之前再查一次今天发过没有', '邮件主题就是当天的标题', '同时发布网页版和往期'] },
          ],
          after: [
            '编辑标准写在提示词里，每条内容必须过三问：读者会因为这条信息做出不同的决策吗？这是新的事实，还是噪音？有没有具体的数字或名字？',
            '排版参照 Apple 的新闻邮件和 Stratechery：白底黑字，层级只靠字号、字重和留白，全期只有链接一种颜色。开头是期号、当天最重要的一件事和主编的一句话；头条写「为什么重要」；每条下面一行写分类、信号强度（●●○）、来源和讨论；之后是社区在聊、观点、新模型、新产品、论文、开源、快讯。',
            '信号强度：几个独立来源报道了同一件事，或者社区里讨论得有多热，最多三个点。',
          ],
        },
        {
          h: '取舍',
          tech: true,
          table: {
            head: ['决定', '原因', '放弃的方案'],
            rows: [
              ['模型只引用编号，不写链接', '每个链接和热度数字都能回查到原始素材', '让模型直接写，再事后校验'],
              ['每天发布一期网页版', '既是存档，也让定时任务不会因为 60 天无活动被暂停', '只发邮件，不留痕迹'],
              ['去掉 👍 / 👎 和追踪像素', '接收反馈的服务早已返回 404，留着就是坏链接', '假装有反馈回路'],
              ['Hacker News 改用 Algolia，按整词匹配', '旧做法只看首页 30 条，按子串匹配，「said」也会被当成 AI', '首页接口'],
              // ai-signal CLAUDE.md: of 22 scheduled runs a day only 3–5 start; the wait timer wakes on time without holding a machine.
              ['前一天定闹钟，凌晨排队作后备', '定时任务每天排 22 次，只启动 3 到 5 次；GitHub 的等待计时器到点就醒，等待时不占机器，不用另租服务器', '外部定时服务去触发'],
              ['Reddit 经 AINews 的每日汇总', '直接请求被 403；AINews 每天整理 Reddit 热帖，带讨论热度', '登录 Reddit 接口，要管账号和密钥'],
              ['用 DeepSeek 的 flash 模型，开着深度思考', 'chat 模型 2026-07-24 已经退役；flash 是现在的版本，开着深度思考，想清楚再挑', '关掉深度思考，换更快的回答'],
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
          ],
        },
        {
          h: '还差什么',
          nav: '还差什么',
          list: [
            '推文和播客仍依赖第三方的 follow-builders feed，它一停，这两类就会断。',
            '准点靠前一天设好的闹钟；闹钟没设上，就退回凌晨排队，那天可能晚。',
            // ai-signal CHANGELOG 2026-11-07 (parser read 0 posts without an error). Counted in ai-signal docs/archive:
            // reddit.com links per issue, 10-23: 11; 10-24 to 11-07: 0 except 10-26 (1); 11-08: 12. Its own docs say 「11 天」, which is wrong.
            'Reddit 依赖 AINews 的汇总：AINews 10 月下旬改了写法，10 月 24 日到 11 月 7 日的 15 期里，这一栏只出现过 1 条，当时没有发现。现在读不出会报错，但它停更，这一栏仍会空。',
            '没有读者反馈回路；编辑标准只能靠人读了再改。',
            '模型可能引错编号：链接是真的，但不一定配对。第一期里也还有「正面挑战」「标志性」这类编辑标准不允许的评语。',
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
          h: 'The model cannot write a fake link',
          nav: 'No fakes',
          p: [
            'Models make things up. Let one write links and numbers and sooner or later a convincing fake appears. So every item gets an ID and the model may only cite IDs; code fills in links, scores and stars by ID, and an unknown ID blocks delivery.',
          ],
        },
        {
          h: 'Scheduled for 10:00 each day',
          nav: 'Send time',
          p: [
            'GitHub’s scheduler often runs hours late, and some mornings never starts at all: on 22 Oct the 09:41 job started at 14:32. So after each send, a GitHub wait timer sets an alarm for about 08:10 the next day; runs queued every 20 minutes from 4 a.m. stay as a backup. Whichever starts first claims the day, reads and edits at 09:35, and sends at 10:00:00. The others see it has gone out and stop.',
            'Of the 17 days from 23 Oct to 8 Nov, 16 went out at 10:00; on 3 Nov no queued run started that morning, and the issue went out at 10:14. The alarm was added on 7 Nov.',
          ],
        },
        {
          h: 'Black on white, one page',
          nav: 'Layout',
          p: [
            'The layout follows Apple’s newsletters and Stratechery: black on white, hierarchy from size, weight and space alone, and one colour, for links. It opens with the day’s one big thing and three “30 seconds” items; a line under each gives its source, discussion and signal strength.',
          ],
        },
        {
          h: 'Scope',
          tech: true,
          scope: {
            do: ['Aggregate public sources', 'Select, merge and rewrite to a fixed editorial brief', 'One email, one web issue and an RSS entry a day, every item linked'],
            dont: ['Require X or YouTube API keys', 'Build an app or accounts', 'Track readers: no pixels, no click counting'],
          },
        },
        {
          h: 'How it’s built',
          tech: true,
          flow: [
            { t: 'Wake', n: ['After each send, an alarm is set for about 08:10 the next day', 'Backup: a run every 20 minutes from 04:07 to 09:47 Beijing', 'Whichever starts first claims the day; the rest stop'] },
            { t: 'Collect · 09:35', n: ['Builders on X and podcasts (follow-builders)', 'OpenAI, Anthropic, DeepMind, Google AI, Qwen and other lab blogs', 'Hacker News, Techmeme, Reddit (via AINews)', 'HF Daily Papers and trending models, GitHub Trending and releases, Product Hunt', 'QbitAI, 36Kr', 'Drop anything sent in the last 60 days'] },
            { t: 'Number', n: ['Every item gets an ID: H3, R1, M2…'] },
            { t: 'Edit · DeepSeek', n: ['Select by three questions, merge sources', 'JSON only, IDs only'] },
            { t: 'Resolve', n: ['Code fills in links, scores and stars by ID', 'Check every ID and all three Chinese takeaways', 'Hold the email and keep the source material if editing fails'] },
            { t: 'Deliver · 10:00', n: ['Sent at 10:00:00, after checking once more that today hasn’t gone out', 'The subject line is the day’s headline', 'A web edition and archive go up the same day'] },
          ],
          after: [
            'The editorial standard lives in the prompt. Every item must pass three questions: Would the reader decide differently because of it? Is it a new fact or noise? Does it carry a concrete number or name?',
            'The layout follows Apple’s own newsletters and Stratechery: black type on white, hierarchy from size, weight and space alone, and one colour, for links. It opens with the issue number, the day’s one big thing and an editor’s line; the lead says why it matters; one line under every item gives its tag, signal strength (●●○), source and discussion; then community, voices, new models, new products, papers, open source and quick hits.',
            'Signal strength: how many independent sources covered the story, or how hot the discussion is, up to three dots.',
          ],
        },
        {
          h: 'Trade-offs',
          tech: true,
          table: {
            head: ['Decision', 'Why', 'Given up'],
            rows: [
              ['The model cites IDs, never links', 'Each link and engagement count can be traced back to a source item', 'Let the model write them and check afterwards'],
              ['Publish a web edition every day', 'It is the archive, and it keeps the schedule from being paused after 60 quiet days', 'Email only, no trace'],
              ['Remove 👍 / 👎 and the tracking pixel', 'The feedback service had been returning 404; keeping them meant broken links', 'Pretending there is a feedback loop'],
              ['Hacker News through Algolia, whole-word matching', 'The old code read 30 front-page stories and matched substrings, so “said” counted as AI', 'The front-page API'],
              ['An alarm set the day before, with runs queued from before dawn as backup', 'Of 22 scheduled runs a day only 3 to 5 start; a GitHub wait timer wakes on time without holding a machine, with no server to rent', 'An external scheduler triggering the run'],
              ['Reddit through AINews’ daily recap', 'Direct requests get a 403; AINews collects the hottest threads every day, with their activity', 'Logging in to Reddit’s API, with an account and keys to manage'],
              ['DeepSeek’s flash model, with thinking on', 'The chat model was retired on 2026-07-24; flash replaces it, and with thinking on it thinks before it picks', 'Thinking off, for faster answers'],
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
          ],
        },
        {
          h: 'Still missing',
          nav: 'Still missing',
          list: [
            'Posts and podcasts still depend on the third-party follow-builders feed.',
            'Punctuality rests on the alarm set the day before; if it is not set, the queued morning runs take over and that day may be late.',
            'Reddit depends on the AINews recap: AINews changed its markup in late October, and across the 15 issues from 24 Oct to 7 Nov the section carried a single post before anyone noticed. A failed read is now reported, but if the recap stops, the section still goes empty.',
            'There is no reader feedback loop; the editorial brief improves only when someone reads and edits it.',
            'The model can cite the wrong ID: the link is real but may not match the item. The first issue still had phrases the brief forbids, like “a head-on challenge”.',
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
          h: '最快的转写，是不用转写',
          nav: '先读字幕',
          p: [
            '能读到平台字幕和页面正文，就直接用；没有，才在你的电脑上转写。默认的 SenseVoice 不用显卡，在普通 CPU 上一小时音频约两分钟转完；有 NVIDIA 显卡，还能更快。',
          ],
        },
        {
          h: '先给你文字，视频随后就到',
          nav: '先出文字',
          p: [
            '以前要先下完整段原视频才能转写，几百 MB 的文件会把整件事拖到超时。现在先下音轨、马上出文字，原视频在后台按原画质补齐。一段 47 分钟的 B 站视频，25 秒出文字。',
          ],
          // The app's own result page (Audio2Text docs/assets/result-video-desktop.png).
          shot: 'site-prod-wanxiang',
          shotAlt: '万象成文的结果页：左边是转写出的正文，可以复制、下载；右边是可以播放和下载的视频',
        },
        {
          h: '原文，由你决定怎么改',
          nav: 'AI 校对',
          p: [
            'AI 校对只指出明确的错，由你逐处确认，再另存一份校对版；原文一个字都不动。模型保证不了语义一定对，所以最后一步留给你。',
          ],
        },
        {
          h: '边界',
          tech: true,
          scope: {
            do: ['音频、视频转文字', '图文链接提取正文和图片', '预览并下载原视频、原音频、图片和文本'],
            dont: ['账号体系', '支付、套餐、积分', '多工作台、Agent 后台', '平台化配置中心'],
          },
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
          after: ['只有 Windows 桌面版：抓取和转写都在你自己的电脑上。'],
        },
        {
          h: '取舍',
          tech: true,
          table: {
            head: ['决定', '原因', '放弃的方案'],
            rows: [
              ['默认用 SenseVoice', '在 CPU 上，SenseVoice 的实时率约 0.035（1 小时音频约 2 分钟转完），Faster-Whisper medium 约 2.01。同一批 72 段人工标注的语音、都在显卡上跑 3 轮：普通话错误率 SenseVoice 12.75%、Whisper medium 37.50%，用时 23 秒对 138 秒', '默认上更大的模型'],
              ['能读字幕和正文，就不转写', '最快的转写，是不用转写', '所有内容统一走转写'],
              ['先出文字，原视频后台补齐', '旧的 4 次超时都卡在转写前下载完整原视频（样本 260 MB）；改完同一批链接三轮 0 次超时', '等原视频下完再转写'],
              ['后台补的原视频仍取原画质', '只取分段流会更快，但同一段视频只有 854×462，原视频是 1280×692', '用清晰度换速度'],
              ['小红书直接读页面里的结构化数据', '不再传整页 HTML：传输量从 521 KB 降到 2 KB，总耗时少 30–40%', '先抓整页，再解析'],
              ['只做三件事', '账号、支付、工作台，会把一个工具变成一个平台', '做成平台'],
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
            ['2026.12.26', '主线并入 Mac 适配与千问（Qwen3-ASR）离线模型下载及手动切换，模型保存加载前逐文件验真（待本机基准与打包发版）'],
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
            // docs/platform-benchmark-20261022.md: 39 failures, kept in the denominator.
            '三轮里还有 39 次没拿到：10 条不带分享参数的旧小红书链接读不到；2 条抖音作品分享接口返回空，原因还没查清，不能说登录就能解决；1 期小宇宙读不到内容。',
            '英文的错误率还偏高。测评语料是香港的对话，代表不了方言、背景音乐和所有长视频；不用显卡的版本用的是另一套权重，还没做同样规模的测评。',
            '已发布正式版仅支持 Windows；Mac 适配与千问离线模型已并入主线，待本机基准测试与签名打包。',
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
          h: 'The fastest transcription is the one you skip',
          nav: 'Subtitles first',
          p: [
            'If the platform has subtitles or the page has text, it uses them; only otherwise does it transcribe, on your computer. The default SenseVoice needs no GPU: an hour of audio takes about two minutes on an ordinary CPU, and less with an NVIDIA GPU.',
          ],
        },
        {
          h: 'The text first, the video right behind',
          nav: 'Text first',
          p: [
            'It used to download the whole original video before transcribing, and a few hundred megabytes could stall the job until it timed out. Now it fetches the audio, delivers the text at once, and completes the original video, at full quality, in the background. A 47-minute Bilibili video: text in 25 seconds.',
          ],
          shot: 'site-prod-wanxiang',
          shotAlt: 'The Wanxiang result page (in Chinese): the transcribed text on the left, ready to copy or download; the playable video on the right',
        },
        {
          h: 'Your original, changed only as you decide',
          nav: 'Proofreading',
          p: [
            'AI proofreading flags only clear errors; you confirm each one and save a separate proofread copy, and the original is never touched. A model cannot guarantee meaning, so the last step is yours.',
          ],
        },
        {
          h: 'Scope',
          tech: true,
          scope: {
            do: ['Transcribe audio and video', 'Extract article text and images', 'Preview and download original video, audio, images and text'],
            dont: ['Accounts', 'Payments, plans or credits', 'Workspaces or an agent console', 'A platform-style settings center'],
          },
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
          after: ['There is only the Windows app: fetching and transcribing both happen on your own computer.'],
        },
        {
          h: 'Trade-offs',
          tech: true,
          table: {
            head: ['Decision', 'Why', 'Given up'],
            rows: [
              ['SenseVoice by default', 'On a CPU, SenseVoice runs at a real-time factor of about 0.035 (an hour of audio in about two minutes) versus about 2.01 for Faster-Whisper medium. On the same 72 hand-transcribed clips, both on a GPU, three rounds: Mandarin character error rate 12.75% for SenseVoice and 37.50% for Whisper medium, in 23 s against 138 s', 'A bigger default model'],
              ['Use subtitles and page text when they exist', 'The fastest transcription is the one you skip', 'Transcribe everything'],
              ['Text first, original video in the background', 'All 4 old timeouts were waiting for the whole original video (a 260 MB sample) before transcription; with the change, the same links ran three rounds with no timeouts', 'Wait for the video, then transcribe'],
              ['The background video keeps the original quality', 'The split streams alone are faster, but the same video came out at 854×462 instead of the original 1280×692', 'Trading resolution for speed'],
              ['Read Xiaohongshu’s structured page data directly', 'No full-page HTML: transfer fell from 521 KB to 2 KB and total time by 30–40%', 'Fetch the page, then parse it'],
              ['Do three things only', 'Accounts, payments and workspaces turn a tool into a platform', 'Becoming a platform'],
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
            ['2026.12.26', 'Main branch merges Mac support and optional offline Qwen3-ASR download/switching with per-file verification before save and load (pending local benchmark and release)'],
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
            '39 of the 180 runs still failed: 10 old Xiaohongshu links without their share parameters can’t be read; for 2 Douyin posts the share API returns nothing, for reasons not yet known, so signing in isn’t a proven fix; 1 Xiaoyuzhou episode has no readable content.',
            'The English error rate is still high. The test corpus is Hong Kong conversation; it can’t stand in for dialects, background music or every long video. The CPU build uses different weights and hasn’t been tested at the same scale.',
            'Published releases are Windows only; Mac support and Qwen3-ASR offline switching are on main, pending local benchmarks and packaged release.',
          ],
        },
      ],
    },
  },

];
