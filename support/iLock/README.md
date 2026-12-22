# iLock OTA 更新目录

这个目录是 iLock 服务端/学生端的**签名更新发布目录**，由 Netlify 静态托管，
教室服务端定时拉取 `manifest.json` 并校验 Ed25519 签名后下载更新包。

不要手工把 ZIP 拷进来。发布流程（在 iLock 仓库执行）：

```powershell
cd client; npm run pack                                  # 学生端包
cd ..\server; powershell -ExecutionPolicy Bypass -File scripts\pack.ps1   # 服务端包
cd ..; powershell -ExecutionPolicy Bypass -File tools\release\publish.ps1 # 签名并写入本目录
git add support/iLock; git commit -m "iLock 0.x.x OTA"; git push
```

`publish.ps1` 会：

- 用 `%USERPROFILE%\.ilock\release-private-key.pem`（私钥绝不进仓库）签名 `manifest.json`；
- 写入 `manifest.json`、`server-<版本>.zip`、`client-<版本>.zip`；
- 学生端包超过 80 MiB 时自动拆成 `client-<版本>.zip.part1/part2/...`（GitHub 单文件上限 100 MiB），
  清单的 `parts` 字段固定每个分卷的 SHA-256，服务端逐段校验后拼回完整 ZIP；
- 清理本目录里上一版的清单与包。

服务端在「系统设置 → 更新」里只需要：

- 更新清单地址：`https://xxtsoft.top/support/iLock/manifest.json`（新安装已预填）
- 更新通道：`stable`
- 发布公钥：`DYAdfeKFbZ6UtRoHPdMejZM2oyOLxVATELQE7BhUUG0=`（已预填，与私钥配对）

「自动检查更新」默认关闭，打开后才会定时检查/下载/应用。详细机制见 iLock 仓库的
`docs/ota.md` 与 README 的「OTA 更新」一节。
