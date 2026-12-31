# 🐾 貓掌打字 PawTap

打字時，小貓會坐在鍵盤旁，伸手拍你按下的鍵。支援繁體中文注音與英文，提供 21 隻貓咪選擇。

**介面語言** 預設跟隨手機系統，支援繁體中文、简体中文、English、日本語、한국어。鍵盤輸入支援注音和英文，切換介面語言不會改變輸入法。

## 下載最新測試版

> **下載前請先閱讀[測試版免責聲明](#disclaimer)。** 請保留系統鍵盤，測試時避免輸入敏感資料。

**[📱 第一次安裝？用 Safari 開啟，跟著下一步做](https://shouwapatora.github.io/pawtap-download/setup/)**

iOS 27 以上可免電腦。從 LINE 收到連結時，請選「用 Safari 開啟」。在同一瀏覽器會記住步驟編號，重開機後可繼續。授權、配對和登入需親自確認。

[已設定好 BariStore，直接安裝貓掌打字](https://shouwapatora.github.io/pawtap-download/setup/#7) · [找不到開發者模式？](https://shouwapatora.github.io/pawtap-download/setup/#5) · [QR Code](#qr)

| 裝置 | 下載 | 安裝方式 |
| --- | --- | --- |
| Android | [下載 PawTap.apk](https://github.com/ShouwaPatora/pawtap-download/releases/download/test/PawTap.apk) | 直接安裝，打開「貓掌打字」並依畫面啟用鍵盤 |
| iPhone | [下載 PawTap.ipa](https://github.com/ShouwaPatora/pawtap-download/releases/download/test/PawTap.ipa) | iOS 16 以上，請先看 [iPhone 免費安裝教學](#iphone-install) |

**Android** 若系統詢問，僅允許本次使用的瀏覽器或檔案管理器安裝，完成後可關閉該權限。自帶鍵盤不用開無障礙服務。只有想讓貓趴在其他鍵盤上時才需要開啟，螢幕擷取是選用功能。若舊版內的更新按鈕要求登入，請回本頁下載。

<a id="iphone-install"></a>
## iPhone 免費安裝教學

安裝前請先閱讀[測試版免責聲明](#disclaimer)，了解第三方簽署和帳號風險。

PawTap 支援 **iOS 16 以上**。用 Safari 下載 IPA 後，還要用自己的 Apple 帳號簽署才能安裝。以下是免費測試方式，請依裝置選一種。

- **只有 iPhone，使用 iOS 27 以上** → [BariStore 三步安裝](#baristore) · [找不到開發者模式？](#developer-mode)
- **已經在用 siboot X** → [用 siboot X 安裝](#iphone-only)
- **已經裝好 SideStore** → [在手機選取 IPA](#sidestore)
- **可以用電腦和傳輸線** → [用 Sideloadly 安裝](#sideloadly)

<a id="baristore"></a>
### iOS 27 以上｜用 BariStore 安裝貓掌打字

**[用 Safari 開始逐步安裝 →](https://shouwapatora.github.io/pawtap-download/setup/)** 連上 Wi-Fi，用自己的 iPhone 操作，不用電腦或傳輸線。以下是同一套流程的文字版，選一種跟著做就好。

> BariStore 是第三方工具，會用到手機上的本機 VPN、開發者模式和 Apple 帳號。請先看[免責聲明](#disclaimer)，確認信任再繼續。建議用自己的測試帳號，別把密碼或驗證碼傳給別人。PawTap 尚未用這個方法在實體 iPhone 驗證。

#### 1. 裝好 BariStore

1. 安裝 [a-Shell mini](https://apps.apple.com/tw/app/a-shell-mini/id1543537943) 和 [Clash Mi](https://apps.apple.com/tw/app/clash-mi/id6744321968)，再用 Safari 打開 [BariStore 安裝頁](https://barismd.github.io/BariStore/#install)。
2. 點 **加入到 Clash Mi**（Add to Clash Mi）→ **Add**，選剛加入的 BariStore 設定並連線。
3. 回安裝頁點 **開始安裝**（Run installer）。在 a-Shell mini 裝好後，輸入 `baristore` 並按換行。

<a id="developer-mode"></a>
#### 2. 讓「開發者模式」出現並完成配對

1. 在 BariStore 點 **開始配對**（Start pairing），允許 a-Shell mini 取用「區域網路」。**保留浮動小視窗**，再到「設定 → 隱私權與安全性」滑到底，找「開發者模式」。
2. **如果還沒開啟**，打開開關，依提示重開機並確認啟用。重開後重新連上 Clash Mi，在 a-Shell mini 再輸入 `baristore`，再點一次「開始配對」。已開啟的人直接往下做。
3. 回到「開發者模式」頁面底部，點 **與 BariStore 配對**（Pair with BariStore），依提示在系統設定輸入手機密碼和小視窗的六位數配對碼。回到 BariStore，用自己的 Apple 帳號完成設定。

**還是找不到？** 確認已連 Wi-Fi，在「設定 → 隱私權與安全性 → 區域網路」允許 a-Shell mini。若小視窗暫停，點播放，再重新進入「隱私權與安全性」。[查看配對說明](https://github.com/barismd/BariStore/blob/main/docs/pairing.md)

#### 3. 安裝並試打

1. 用 Safari [開啟手機安裝頁](https://shouwapatora.github.io/pawtap-download/)，點 **用 BariStore 安裝貓掌打字**，選「打開」並確認下載。如果在 LINE 裡點了沒反應，請從選單改用 Safari 開啟。
2. 確認是 PawTap，**保持「移除延伸功能」關閉**，再按「安裝」，才能保留鍵盤。
3. 打開一次 PawTap。若顯示「不受信任的開發者」，到「設定 → 一般 → VPN 與裝置管理」，只信任剛才自己簽署的帳號。
4. 到「設定 → 一般 → 鍵盤 → 鍵盤 → 新增鍵盤」選 **貓掌打字**。打開「備忘錄」，長按 🌐 切換試打，不用開「允許完整取用」。

**按鈕沒反應？** [直接下載 PawTap.ipa](https://github.com/ShouwaPatora/pawtap-download/releases/download/test/PawTap.ipa)，再到 BariStore「精選 → 添加 IPA → 選取檔案」，從「下載項目」選 `PawTap.ipa`，接著照上面第 2 點操作。

<a id="qr"></a>
#### 在電腦上看這一頁？用 iPhone 掃碼

用已設定好 BariStore 的 iPhone 掃描，或[直接點這裡免掃碼](https://shouwapatora.github.io/pawtap-download/)。

<a href="https://shouwapatora.github.io/pawtap-download/"><img src="docs/PawTap-BariStore-QR.png" width="212" height="212" alt="PawTap 安裝 QR Code，點圖開啟手機安裝頁"></a>

[開啟原尺寸 QR Code](https://shouwapatora.github.io/pawtap-download/PawTap-BariStore-QR.png)

**每週續簽**　免費簽章有效期為 7 天。建議第 6 天連上 Wi-Fi 和 Clash Mi，打開 BariStore → **我的 App → 全部重新整理**，確認到期日有更新。安裝或續簽完成後可以中斷 Clash Mi 連線。

---

<a id="iphone-only"></a>
### iOS 27 以上｜用 siboot X 安裝 PawTap（實驗方式）

準備一支連上 Wi-Fi 的 iPhone。全程在自己的手機上操作，不用連電腦或加入別人的網路。手機需用 WireGuard 建立本機通道（Loopback），安裝和續簽時才需要開啟。**PawTap 尚未透過此方法在實體 iPhone 驗證。**

> **安裝前請先閱讀[測試版免責聲明](#disclaimer)。** [siboot X](https://github.com/iamgasgass/sibootX) 是第三方工具，會要求 Apple 帳號、密碼及驗證碼，並保留登入狀態。請先評估是否信任它，建議用自己的獨立測試帳號。不願提供這些資料給第三方工具，就先別進行。不要把密碼、驗證碼、配對檔或通道設定檔傳給任何人。

#### 1. 下載工具與鍵盤

- 從 App Store 安裝 [a-Shell mini](https://apps.apple.com/tw/app/a-shell-mini/id1543537943) 和 [WireGuard](https://apps.apple.com/tw/app/wireguard/id1441195209)。
- 用 Safari [下載 PawTap.ipa](https://github.com/ShouwaPatora/pawtap-download/releases/download/test/PawTap.ipa)，留在「檔案 → 下載項目」。不用解壓縮。

#### 2. 第一次設定手機

1. 到「設定 → 隱私權與安全性 → 開發者模式」開啟並依提示重開機。找不到這個選項時，先往下做，等工具開始配對時再回來看。
2. 用 Safari 開啟 [siboot X 專案的 Running it 段落](https://github.com/iamgasgass/sibootX/blob/main/ashell/README.md#running-it)。確認網址是 `github.com/iamgasgass/sibootX`，找到「Then paste this line」下方以 `curl` 開頭、包含 `ashell/install.sh` 的那一行。這行會下載並執行第三方程式，確認信任後才複製到 **a-Shell mini**，按換行鍵執行。之後再開只要輸入 `sibootx`。
3. 在 siboot X 選 **Set up Loopback → Save Loopback.conf**。若沒跳出提示，到 **Settings → Backup connection** 找。打開 WireGuard，按 **＋ → 從檔案或封存檔建立**，選剛存的 `Loopback.conf`，開啟 Loopback。回到 a-Shell mini。

#### 3. 安裝 PawTap，保留鍵盤

1. 在 **Install** 選 **Custom .ipa → Choose an IPA**，從「檔案」選取 `PawTap.ipa`。
2. 展開 **Install options**，建議先把 **Remove extensions** 和 **Use main profile** 都關閉。第一項關閉可保留鍵盤，第二項關閉讓鍵盤有獨立的 App ID。按 **Install**。若詢問是否移除擴充功能，請選保留。
3. 初次出現 **Start pairing** 時，點一下並保留顯示六位數的浮動小視窗。到「設定 → 隱私權與安全性 → 開發者模式」底部選 **Pair with siboot X**，依提示在系統設定中輸入手機密碼及配對碼。若剛開啟開發者模式並重開機，請重新開啟 Loopback 和 `sibootx`。
4. 回到 a-Shell mini，依提示用自己的測試帳號簽署，等待安裝完成。若出現「不受信任的開發者」，到「設定 → 一般 → VPN 與裝置管理」，只信任剛才自己用來簽署的帳號。

#### 4. 試打與續簽

- **試打**　安裝後可關閉 Loopback。打開一次 PawTap，到「設定 → 一般 → 鍵盤 → 鍵盤 → 新增鍵盤」選「貓掌打字」或 PawTap。在「備忘錄」長按 🌐 切換鍵盤，試打幾個字，再到 LINE 試用。無須開啟「允許完整取用」。
- **找不到鍵盤**　請確認安裝時沒有移除擴充功能，必要時照第 3 步重新簽署。只看到 App 圖示還不能確認鍵盤可用。
- **續簽**　[免費簽章有效期為 7 天](https://developer.apple.com/help/account/basics/about-your-developer-account/)。建議第 6 天連上 Wi-Fi、開啟 Loopback，在 a-Shell mini 輸入 `sibootx`，到 **My apps → Refresh**，確認剩餘天數更新後再關閉 Loopback。

<a id="sidestore"></a>
### 使用 SideStore

**第一次設定**　準備傳輸線、電腦、Wi-Fi 和自己的 Apple 帳號。依 [官方準備清單](https://docs.sidestore.io/docs/installation/prerequisites) 設定手機上的 VPN，並在電腦安裝 iloader。用傳輸線接上 iPhone，確認信任這台電腦，在 iloader 選取手機並按「Install SideStore (Stable)」。接著依 [官方安裝步驟](https://docs.sidestore.io/docs/installation/install) 完成信任、開發者模式和首次續簽。

**在手機安裝 PawTap**

1. 用 Safari [下載 PawTap.ipa](https://github.com/ShouwaPatora/pawtap-download/releases/download/test/PawTap.ipa)。如果已經下載，可以跳過這一步。
2. 連上 Wi-Fi，開啟設定 SideStore 時使用的 VPN。
3. 打開 SideStore → **My Apps** → **＋**，在「檔案」中選擇 `PawTap.ipa`。找不到時，可在「最近項目」或「下載項目」查看。
4. 如果詢問是否移除擴充功能，選擇**保留**。等 PawTap 出現在 My Apps，再依下方步驟啟用鍵盤。

**每週續簽**　免費簽章有效期為 7 天。請在到期前連上 Wi-Fi、開啟上述 VPN，到 My Apps 點「Refresh All」或各 App 旁的剩餘天數，確認 SideStore 和 PawTap 都已續簽。若 SideStore 本身已過期而無法開啟，可能需要再用電腦安裝。

<a id="sideloadly"></a>
### 用電腦搭配 Sideloadly

1. 在 Windows 或 Mac 從 [Sideloadly 官網](https://sideloadly.io/) 安裝工具，並在電腦下載本頁的 IPA。
2. 用傳輸線連接 iPhone，解鎖並確認信任這台電腦。
3. 在 Sideloadly 選取手機，拖入 IPA，使用自己的 Apple 帳號，保留鍵盤擴充功能，再按「Start」。
4. 如果 iPhone 提示開發者尚未受信任，到「設定 → 一般 → VPN 與裝置管理」確認是自己的帳號後再信任。若系統要求開發者模式，請到「設定 → 隱私權與安全性 → 開發者模式」開啟並依提示重新啟動。
5. 免費簽章同樣只有 7 天。可依官網設定電腦自動續簽，或在到期前重新簽署。

### 安裝後，如何叫出貓掌鍵盤？

1. 先打開一次 PawTap，再到「設定 → 一般 → 鍵盤 → 鍵盤 → 新增鍵盤」選擇 PawTap。
2. 打開「備忘錄」，點一下文字區，長按地球鍵 🌐 切換到 PawTap。打字不需要開啟「允許完整取用」。
3. 如果 App 已安裝但清單找不到 PawTap，先確認安裝時保留了鍵盤擴充功能。若曾移除，請用原本的 IPA 重新安裝並保留擴充功能。

iPhone 版只支援 PawTap 自帶鍵盤，無法讓貓趴在其他鍵盤上。請勿將 Apple 帳號密碼、驗證碼或裝置配對檔傳給他人。

<a id="disclaimer"></a>
## 測試版免責聲明

**請先備份重要資料，保留系統鍵盤，並用不含個資的文字試打。** 如果無法接受下列風險，請先不要安裝或使用。

- **測試範圍**　PawTap 已通過模擬器測試，尚未驗證所有實體裝置。Android 使用測試簽章，iPhone 的 BariStore 和 siboot X 安裝流程尚未在實機驗證。開發者無法保證每台裝置都能安裝、正確輸入或持續使用。簽章到期、系統更新或相容性問題都可能讓鍵盤暫時失效。
- **輸入與隱私**　測試時請勿輸入密碼、驗證碼、銀行資料或私人訊息。重要內容請在送出前核對。只開啟你理解且需要的權限，回報問題前請遮住截圖中的帳號、對話及其他個資。
- **第三方工具**　請從本頁的下載連結取得 PawTap。簽署工具及其登入、連線與資料處理由各工具提供者管理。列出教學不代表 PawTap 已審核或保證這些工具安全。請自行評估是否信任工具及其要求的權限。PawTap 開發者不會要求你傳送密碼、驗證碼、憑證或配對檔。
- **遇到異常**　請先切回系統鍵盤，停用 PawTap 並撤銷不再需要的權限。若發現不明登入或懷疑帳號外洩，請立即依 [Apple 帳號安全指引](https://support.apple.com/zh-tw/102560) 處理。

**責任範圍**　在法律允許的範圍內，開發者不對因第三方工具故障、非官方修改或使用者自行變更裝置設定所造成的損失負責。本聲明不限制使用者依法享有的權利，也不排除依法不得免除的責任。

[查看下載檔與更新紀錄](https://github.com/ShouwaPatora/pawtap-download/releases/tag/test)

本頁僅提供安裝檔與說明。PawTap 未開放原始碼。第三方素材沿用各自授權，注音詞庫授權見 App 內的「注音詞庫授權」。
