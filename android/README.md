# Android 离线版（WebView 壳）

把根目录的静态站点整体打进 `assets/www`，用系统 WebView 离线加载 `file:///android_asset/www/index.html`。
不申请任何权限、不联网，体积约 1 MB。

## 目录

| 路径 | 说明 |
|---|---|
| `app/AndroidManifest.xml` | 清单：单 Activity、无权限、`adjustResize` |
| `app/java/.../MainActivity.java` | WebView 初始化、JS 弹窗支持、外链交给系统浏览器、返回键回退 |
| `app/res/values/*.xml` | 应用名、主题色（`#14213D` 状态栏 / `#F7F3EA` 背景） |
| `app/res/mipmap-anydpi-v26/ic_launcher.xml` | 自适应图标 |
| `build.ps1` | 手工工具链构建脚本（aapt2 → javac → d8 → zipalign → apksigner） |

启动图标由 `build.ps1` 从仓库根目录的 `icons/icon-512.png`（传统图标）与 `icons/icon-maskable-512.png`（自适应前景）现场缩放生成，因此不入库。

## 构建

需要：Android SDK（build-tools 34.0.0、platforms/android-34）与 JDK 17+。

```powershell
pwsh -File android/build.ps1 -Sdk D:\android\sdk -Jdk 'C:\Program Files\Java\jdk-21'
```

- 默认输出 `android/dist/c-language-quiz-v2.apk`（已被 `.gitignore` 忽略）。
- 首次构建会在 `$env:TEMP\clanguagequiz-build\keys\release.p12` 生成签名密钥，密码写入同目录 `keystore.pass.txt`。**这两个文件请自行备份**：以后升级安装必须用同一密钥签名。也可以显式传 `-Keystore`、`-KeystorePassFile` 指定位置。
- 版本号用 `-VersionCode` / `-VersionName` 覆盖，最低与目标 SDK 用 `-MinSdk` / `-TargetSdk` 覆盖。

## 页面侧约定

- `app.js` 在 `file:` 协议下跳过 Service Worker 注册（离线已由 assets 保证）。
- 进度存 `localStorage`，在 WebView 里按 `file://` 源持久化，卸载应用才会清除。
