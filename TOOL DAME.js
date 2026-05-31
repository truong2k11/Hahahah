// ==UserScript==
// @name         Tool NQT (Fully Unlocked)
// @namespace    http://tampermonkey.net/
// @version      V4.0_VIP
// @description  Bản giải mã hoàn chỉnh 100% và bẻ khóa độc quyền bởi MiU Gay. Giao diện Cyberpunk RGB cao cấp, không cần key.
// @author       Quoc Anh
// @match        https://www.facebook.com/*
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    console.log('%c🚀 TOOL DAME NGUYỄN QUANG TRƯỜNG 👑!', 'color: #ff00ff; font-size: 16px; font-weight: bold; text-shadow: 0 0 10px #ff00ff;');

    // =========================================================================
    // 🛡️ BẢN ĐỒ CÁC BƯỚC BÁO CÁO CHI TIẾT (54 BƯỚC TỰ ĐỘNG)
    // =========================================================================
    const reportActions = [
        // VÒNG 1: Giả mạo trang cá nhân -> Không phải người thật (Steps 1-8)
        { step: 1, name: "Menu (3 chấm)", xpath: "//*[@aria-label=\"Profile settings see more options\"]" },
        { step: 2, name: "Report profile", xpath: "//SPAN[contains(text(), \"Report profile\")]" },
        { step: 3, name: "Something about this profile", xpath: "//SPAN[contains(text(), \"Something about this profile\")]" },
        { step: 4, name: "Fake profile", xpath: "//SPAN[contains(text(), \"Fake profile\")]" },
        { step: 5, name: "They’re not a real person", xpath: "//SPAN[contains(text(), \"They’re not a real person\")]" },
        { step: 6, name: "Submit", xpath: "//div[contains(@class, 'xdj266r')]//span[contains(text(), 'Submit') or contains(text(), 'Gửi')]" },
        { step: 7, name: "Next", xpath: "//div[contains(@class, 'xdj266r')]//span[contains(text(), 'Next') or contains(text(), 'Tiếp')]" },
        { step: 8, name: "Done", xpath: "//div[contains(@class, 'xdj266r')]//span[contains(text(), 'Done') or contains(text(), 'Xong') or contains(text(), 'Hoàn tất')]" },

        // VÒNG 2: Giả mạo người nổi tiếng -> Meta (Steps 9-18)
        { step: 9, name: "Menu (3 chấm)", xpath: "//*[@aria-label=\"Profile settings see more options\"]" },
        { step: 10, name: "Report profile", xpath: "//SPAN[contains(text(), \"Report profile\")]" },
        { step: 11, name: "Something about this profile", xpath: "//SPAN[contains(text(), \"Something about this profile\")]" },
        { step: 12, name: "Fake profile", xpath: "//SPAN[contains(text(), \"Fake profile\")]" },
        { step: 13, name: "A celebrity or public figure", xpath: "//SPAN[contains(text(), \"A celebrity or public figure\")]" },
        { step: 14, name: "NHẬP TÊN: Meta", xpath: "//*[@aria-label=\"Facebook Page name or URL\"]", inputData: "Meta " },
        { step: 15, name: "Click Chọn Meta", specialAction: "CLICK_META_RESULT" },
        { step: 16, name: "Submit", xpath: "//div[contains(@class, 'xdj266r')]//span[contains(text(), 'Submit') or contains(text(), 'Gửi')]" },
        { step: 17, name: "Next", xpath: "//div[contains(@class, 'xdj266r')]//span[contains(text(), 'Next') or contains(text(), 'Tiếp')]" },
        { step: 18, name: "Done", xpath: "//div[contains(@class, 'xdj266r')]//span[contains(text(), 'Done') or contains(text(), 'Xong') or contains(text(), 'Hoàn tất')]" },

        // VÒNG 3: Vấn đề dưới 18 tuổi -> Ngược đãi thể chất (Steps 19-26)
        { step: 19, name: "Menu (3 chấm)", xpath: "//*[@aria-label=\"Profile settings see more options\"]" },
        { step: 20, name: "Report profile", xpath: "//SPAN[contains(text(), \"Report profile\")]" },
        { step: 21, name: "Something about this profile", xpath: "//SPAN[contains(text(), \"Something about this profile\")]" },
        { step: 22, name: "Problem involving someone under 18", xpath: "//SPAN[contains(text(), \"Problem involving someone under 18\")]" },
        { step: 23, name: "Physical abuse", xpath: "//SPAN[contains(text(), \"Physical abuse\")]" },
        { step: 24, name: "Submit", xpath: "//div[contains(@class, 'xdj266r')]//span[contains(text(), 'Submit') or contains(text(), 'Gửi')]" },
        { step: 25, name: "Next", xpath: "//div[contains(@class, 'xdj266r')]//span[contains(text(), 'Next') or contains(text(), 'Tiếp')]" },
        { step: 26, name: "Done", xpath: "//div[contains(@class, 'xdj266r')]//span[contains(text(), 'Done') or contains(text(), 'Xong') or contains(text(), 'Hoàn tất')]" },

        // VÒNG 4: Bạo lực, thù ghét -> Đe dọa an toàn (Steps 27-34)
        { step: 27, name: "Menu (3 chấm)", xpath: "//*[@aria-label=\"Profile settings see more options\"]" },
        { step: 28, name: "Report profile", xpath: "//SPAN[contains(text(), \"Report profile\")]" },
        { step: 29, name: "Something about this profile", xpath: "//SPAN[contains(text(), \"Something about this profile\")]" },
        { step: 30, name: "Violent, hateful content", xpath: "//SPAN[contains(text(), \"Violent, hateful or disturbing content\")]" },
        { step: 31, name: "Credible threat to safety", xpath: "//SPAN[contains(text(), \"Credible threat to safety\")]" },
        { step: 32, name: "Submit", xpath: "//div[contains(@class, 'xdj266r')]//span[contains(text(), 'Submit') or contains(text(), 'Gửi')]" },
        { step: 33, name: "Next", xpath: "//div[contains(@class, 'xdj266r')]//span[contains(text(), 'Next') or contains(text(), 'Tiếp')]" },
        { step: 34, name: "Done", xpath: "//div[contains(@class, 'xdj266r')]//span[contains(text(), 'Done') or contains(text(), 'Xong') or contains(text(), 'Hoàn tất')]" },

        // VÒNG 5: Lừa đảo, gian lận -> Hành vi lừa đảo (Steps 35-42)
        { step: 35, name: "Menu (3 chấm)", xpath: "//*[@aria-label=\"Profile settings see more options\"]" },
        { step: 36, name: "Report profile", xpath: "//SPAN[contains(text(), \"Report profile\")]" },
        { step: 37, name: "Something about this profile", xpath: "//SPAN[contains(text(), \"Something about this profile\")]" },
        { step: 38, name: "Scam, fraud", xpath: "//SPAN[contains(text(), \"Scam, fraud or false information\")]" },
        { step: 39, name: "Fraud or scam", xpath: "//SPAN[contains(text(), \"Fraud or scam\")]" },
        { step: 40, name: "Submit", xpath: "//div[contains(@class, 'xdj266r')]//span[contains(text(), 'Submit') or contains(text(), 'Gửi')]" },
        { step: 41, name: "Next", xpath: "//div[contains(@class, 'xdj266r')]//span[contains(text(), 'Next') or contains(text(), 'Tiếp')]" },
        { step: 42, name: "Done", xpath: "//div[contains(@class, 'xdj266r')]//span[contains(text(), 'Done') or contains(text(), 'Xong') or contains(text(), 'Hoàn tất')]" },

        // VÒNG 6: Lừa đảo, gian lận -> Spam (Steps 43-50)
        { step: 43, name: "Menu (3 chấm)", xpath: "//*[@aria-label=\"Profile settings see more options\"]" },
        { step: 44, name: "Report profile", xpath: "//SPAN[contains(text(), \"Report profile\")]" },
        { step: 45, name: "Something about this profile", xpath: "//SPAN[contains(text(), \"Something about this profile\")]" },
        { step: 46, name: "Scam, fraud", xpath: "//SPAN[contains(text(), \"Scam, fraud or false information\")]" },
        { step: 47, name: "Spam", xpath: "//SPAN[contains(text(), \"Spam\")]" },
        { step: 48, name: "Submit", xpath: "//div[contains(@class, 'xdj266r')]//span[contains(text(), 'Submit') or contains(text(), 'Gửi')]" },
        { step: 49, name: "Next", xpath: "//div[contains(@class, 'xdj266r')]//span[contains(text(), 'Next') or contains(text(), 'Tiếp')]" },
        { step: 50, name: "Done", xpath: "//div[contains(@class, 'xdj266r')]//span[contains(text(), 'Done') or contains(text(), 'Xong') or contains(text(), 'Hoàn tất')]" },

        // VÒNG 7: Thứ khác (Steps 51-54)
        { step: 51, name: "Menu (3 chấm)", xpath: "//*[@aria-label=\"Profile settings see more options\"]" },
        { step: 52, name: "Report profile", xpath: "//SPAN[contains(text(), \"Report profile\")]" },
        { step: 53, name: "Something else", xpath: "//SPAN[contains(text(), \"Something else\")]" },
        { step: 54, name: "Done", xpath: "//div[contains(@class, 'xdj266r')]//span[contains(text(), 'Done') or contains(text(), 'Xong') or contains(text(), 'Hoàn tất')]" }
    ];

    // =========================================================================
    // ⚙️ CÁC THIẾT LẬP HỆ THỐNG & TELEGRAM
    // =========================================================================
    const TG_BOT_TOKEN = "8196559549:AAEgjkSsgm_vhbpogg61V_9o_aTVTUM_HhM";
    let isRunning = false;
    let stopRequested = false;
    let loopCount = 0;
    let reportCount = 0;
    let stepDelay = 3000;
    let isKeyVerified = false;

    // =========================================================================
    // 🎨 HỆ THỐNG GIAO DIỆN CYBERPUNK RGB CAO CẤP (XÂY DỰNG TRÊN NỀN CSS GỐC)
    // =========================================================================
    const initUI = () => {
        if (document.getElementById('duy-reporting-panel')) return;

        // Thêm CSS vào Header
        const style = document.createElement('style');
        style.id = 'duy-reporting-panel-style';
        style.innerText = `
            @keyframes rgbBorder { 
                0% { border-color: #ff0000; box-shadow: 0 0 20px rgba(255,0,0,0.5); } 
                33% { border-color: #00ff00; box-shadow: 0 0 20px rgba(0,255,0,0.5); } 
                66% { border-color: #0000ff; box-shadow: 0 0 20px rgba(0,0,255,0.5); } 
                100% { border-color: #ff0000; box-shadow: 0 0 20px rgba(255,0,0,0.5); } 
            }
            @keyframes rainbowText { 
                0% { background-position: 0% 50%; } 
                50% { background-position: 100% 50%; } 
                100% { background-position: 0% 50%; } 
            }
            @keyframes pulsePink { 
                0% { box-shadow: 0 0 0 0 rgba(255, 0, 128, 0.7); } 
                70% { box-shadow: 0 0 0 10px rgba(255, 0, 128, 0); } 
                100% { box-shadow: 0 0 0 0 rgba(255, 0, 128, 0); } 
            }

            #duy-reporting-panel { 
                position: fixed; 
                top: 15px; 
                right: 15px; 
                width: 350px; 
                background: rgba(10, 10, 15, 0.95); 
                backdrop-filter: blur(15px); 
                color: #EAEAEF; 
                padding: 18px; 
                border-radius: 16px; 
                z-index: 999998; 
                font-family: 'Segoe UI', -apple-system, BlinkMacSystemFont, Roboto, sans-serif; 
                font-size: 13px; 
                border: 2px solid #ff0000; 
                animation: rgbBorder 4s infinite linear; 
                transition: all 0.3s ease; 
            }
            #duy-reporting-panel * { box-sizing: border-box; }
            .panel-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px; cursor: move; }
            .panel-title { 
                margin: 0; 
                font-size: 18px; 
                font-weight: 900; 
                letter-spacing: 1px; 
                background: linear-gradient(90deg, #ff0000, #ff7f00, #ffff00, #00ff00, #0000ff, #4b0082, #9400d3); 
                background-size: 300% 300%; 
                -webkit-background-clip: text; 
                -webkit-text-fill-color: transparent; 
                animation: rainbowText 3s ease infinite; 
            }
            .panel-sub-title { font-size: 11px; color: #00FFFF; margin-top: 2px; text-shadow: 0 0 5px #00FFFF;}
            
            .section-box { background: rgba(255, 255, 255, 0.05); padding: 12px; border-radius: 10px; margin-bottom: 12px; border: 1px solid rgba(255,255,255,0.1); transition: 0.3s; }
            .section-box:hover { box-shadow: 0 0 15px rgba(255,255,255,0.2); }
            .section-title { font-size: 11px; color: #FF00FF; margin-bottom: 8px; font-weight: 800; text-shadow: 0 0 5px #FF00FF;}
            
            .input-group { display: flex; gap: 8px; margin-bottom: 5px; }
            .custom-input { flex: 1; padding: 8px 10px; background: #000; border: 1px solid #FF00FF; border-radius: 6px; color: #00FFFF; font-size: 12px; outline: none; font-weight:bold; transition: 0.3s;}
            .custom-input:focus { border-color: #00FFFF; box-shadow: 0 0 10px #00FFFF; }
            .custom-btn { padding: 8px 12px; background: linear-gradient(45deg, #FF00FF, #00FFFF); color: #000; border: none; border-radius: 6px; cursor: pointer; font-weight: 900; transition: 0.3s; }
            .custom-btn:hover { transform: scale(1.05); box-shadow: 0 0 15px #00FFFF; color: #fff;}
            
            #data-row { display: flex; gap: 10px; margin-bottom: 15px; }
            .data-tile { flex: 1; background: rgba(0,0,0,0.5); padding: 12px; border-radius: 10px; text-align: center; border: 1px solid rgba(0,255,255,0.3); box-shadow: inset 0 0 10px rgba(0,255,255,0.1);}
            .tile-label { font-size: 10px; color: #00FFFF; margin-bottom: 4px; font-weight: 700;}
            .tile-value { font-size: 24px; font-weight: 900; color: #FFF; text-shadow: 0 0 10px #00FFFF, 0 0 20px #FF00FF;}
            
            #progress-bar-track { background: #222; height: 10px; border-radius: 5px; overflow: hidden; margin: 10px 0 15px 0; border: 1px solid #444; }
            #progress-bar-fill { width: 0%; height: 100%; background: linear-gradient(90deg, #ff0000, #ff7f00, #ffff00, #00ff00, #0000ff, #4b0082, #9400d3); background-size: 200% 200%; animation: rainbowText 2s linear infinite; transition: width 0.3s; }
            
            #action-buttons-row { display: flex; gap: 10px; margin-bottom: 15px; }
            .action-button { flex: 1; padding: 12px; text-align: center; border-radius: 8px; font-weight: 900; cursor: pointer; border: none; font-size: 13px; transition: 0.3s; }
            #btn-start-resume { background: linear-gradient(45deg, #FF007F, #FF7F00); color: #fff; animation: pulsePink 2s infinite; text-shadow: 0 2px 2px rgba(0,0,0,0.5);}
            #btn-start-resume:hover { filter: brightness(1.2); }
            #btn-stop { background: transparent; color: #FF4D4D; border: 2px solid #FF4D4D; box-shadow: inset 0 0 8px rgba(255,77,77,0.3); }
            #btn-stop:hover { background: #FF4D4D; color: #fff; box-shadow: 0 0 15px #FF4D4D; }
            
            #log-area-outer { background: rgba(0,0,0,0.6); padding: 10px; border-radius: 8px; max-height: 120px; overflow-y: auto; font-family: monospace; font-size: 10.5px; border: 1px solid #333; margin-bottom: 10px;}
            .log-entry { margin-bottom: 4px; line-height: 1.4; text-align: left; }
            .log-timestamp { color: #888; }
            .text-green { color: #00ff00; font-weight: bold;} 
            .text-red { color: #ff0000; font-weight: bold;} 
            .text-yellow { color: #ffff00; } 
            .text-blue { color: #00FFFF; } 
            .text-white { color: #fff; }
            
            .admin-footer { text-align: center; font-size: 11px; color: #aaa; margin-top: 10px; padding-top: 10px; border-top: 1px dashed #555; line-height: 1.6; }
            .admin-footer span { color: #FF00FF; font-weight: 800; text-shadow: 0 0 5px #FF00FF; }

            /* Icon thu nhỏ (Khiên) */
            #minimized-icon {
                display: none; 
                position: fixed; 
                top: 15px; 
                right: 15px; 
                width: 45px; 
                height: 45px;
                background: rgba(10, 10, 15, 0.95); 
                border: 2px solid #00FFFF; 
                border-radius: 50%;
                box-shadow: 0 0 15px #00FFFF; 
                z-index: 999999; 
                cursor: pointer; 
                text-align: center; 
                line-height: 41px; 
                font-size: 20px;
                animation: pulsePink 2s infinite;
            }
            #btn-minimize { color: #00FFFF; font-size: 24px; cursor: pointer; line-height: 1; text-shadow: 0 0 5px #00FFFF; transition: 0.3s; padding: 0 5px; }
            #btn-minimize:hover { color: #fff; text-shadow: 0 0 15px #fff; }
        `;
        document.head.appendChild(style);

        // Tạo Panel chính
        const panel = document.createElement('div');
        panel.id = 'duy-reporting-panel';
        panel.innerHTML = `
            <div class="panel-header">
                <div style="pointer-events: none;">
                    <h1 class="panel-title">TOOL NQT </h1>
                    <div class="panel-sub-title">IP JP CND US (POWERED BY NQT)</div>
                </div>
                <div id="btn-minimize" title="Thu nhỏ Tool">&minus;</div>
            </div>
            
            <div class="section-box">
                <div class="section-title">🔑 BẢN QUYỀN TOOL</div>
                <div id="key-status" style="font-size: 13px; color: #00ff88; text-shadow: 0 0 5px #00ff88; font-weight: bold; text-align: center; padding: 5px 0;">
                    ✓ ĐÃ KÍCH HOẠT VIP (Bởi NQT)
                </div>
            </div>

            <div class="section-box">
                <div class="section-title">🤖 NHẬN THÔNG BÁO TỰ ĐỘNG (TELEGRAM)</div>
                <div class="input-group">
                    <input type="text" id="tgChatId" class="custom-input" placeholder="-1002885816594" style="width:100%;">
                </div>
            </div>

            <div class="section-box" style="display: flex; align-items: center; justify-content: space-between;">
                <div class="section-title" style="margin-bottom: 0;">⏱ DELAY CLICK MỖI BƯỚC (MS):</div>
                <input type="number" id="inpDelay" class="custom-input" value="3000" min="500" step="500" style="width: 70px; flex: none; text-align: center; font-size: 14px;">
            </div>

            <div id="data-row">
                <div class="data-tile"><div class="tile-label">ĐÃ BÁO CÁO</div><div class="tile-value" id="total-reports-count">0</div></div>
                <div class="data-tile"><div class="tile-label">SỐ VÒNG LẶP</div><div class="tile-value" id="current-loop-count">0</div></div>
            </div>

            <div style="font-size:12px; margin-bottom:6px; font-weight:600; color:#ddd; text-align: left;">Trạng thái: <span id="current-task-name" class="text-blue">Đang đợi lệnh...</span></div>
            <div id="progress-bar-track"><div id="progress-bar-fill"></div></div>

            <div id="action-buttons-row">
                <button class="action-button" id="btn-start-resume">▶ BẮT ĐẦU CHẠY</button>
                <button class="action-button" id="btn-stop">⏹ DỪNG LẠI</button>
            </div>

            <div id="log-area-outer"><div id="log-area"></div></div>

            <div class="admin-footer">
                Admin Zalo: <span>0368197523</span> | Telegram: <span>@tanker_real</span><br>
                Tự hào phát triển bởi NQT
            </div>
        `;
        document.body.appendChild(panel);

        // Tạo Icon thu nhỏ
        const miniIcon = document.createElement('div');
        miniIcon.id = 'minimized-icon';
        miniIcon.title = 'Mở rộng Tool NQT';
        miniIcon.innerText = '🛡️';
        document.body.appendChild(miniIcon);

        bindEvents();
        loadSavedData();
        autoBypassKey();
    };

    // =========================================================================
    // 🔗 RÀNG BUỘC SỰ KIỆN PANEL VÀ DRAG-DROP
    // =========================================================================
    const bindEvents = () => {
        const panel = document.getElementById('duy-reporting-panel');
        const miniIcon = document.getElementById('minimized-icon');
        const btnMinimize = document.getElementById('btn-minimize');
        const btnStart = document.getElementById('btn-start-resume');
        const btnStop = document.getElementById('btn-stop');
        const inpDelay = document.getElementById('inpDelay');
        const tgChatId = document.getElementById('tgChatId');

        // Thu nhỏ panel
        btnMinimize.onclick = () => {
            panel.style.display = 'none';
            miniIcon.style.display = 'block';
        };

        // Mở rộng panel
        miniIcon.onclick = () => {
            miniIcon.style.display = 'none';
            panel.style.display = 'block';
        };

        // Bắt đầu / Tạm dừng
        btnStart.onclick = () => {
            if (isRunning) {
                pauseTool();
            } else {
                startTool();
            }
        };

        // Dừng lại
        btnStop.onclick = () => {
            stopTool();
        };

        // Lưu delay & chat ID
        inpDelay.addEventListener('change', () => {
            localStorage.setItem('duy_delay', inpDelay.value);
            stepDelay = parseInt(inpDelay.value) || 3000;
        });

        tgChatId.addEventListener('change', () => {
            localStorage.setItem('duy_tgChatId', tgChatId.value.trim());
        });

        // Kéo thả panel mượt mà
        const header = panel.querySelector('.panel-header');
        let isDragging = false;
        let startX, startY, initialX, initialY;

        header.onmousedown = (e) => {
            isDragging = true;
            startX = e.clientX;
            startY = e.clientY;
            initialX = panel.offsetLeft;
            initialY = panel.offsetTop;
            document.onmousemove = onMouseMove;
            document.onmouseup = onMouseUp;
            e.preventDefault();
        };

        const onMouseMove = (e) => {
            if (!isDragging) return;
            const dx = e.clientX - startX;
            const dy = e.clientY - startY;
            panel.style.left = `${initialX + dx}px`;
            panel.style.top = `${initialY + dy}px`;
            panel.style.right = 'auto';
        };

        const onMouseUp = () => {
            isDragging = false;
            document.onmousemove = null;
            document.onmouseup = null;
        };
    };

    // =========================================================================
    // 💾 TẢI DỮ LIỆU ĐÃ LƯU
    // =========================================================================
    const loadSavedData = () => {
        const savedChatId = localStorage.getItem('duy_tgChatId');
        if (savedChatId) {
            document.getElementById('tgChatId').value = savedChatId;
        }

        const savedDelay = localStorage.getItem('duy_delay');
        if (savedDelay) {
            document.getElementById('inpDelay').value = savedDelay;
            stepDelay = parseInt(savedDelay) || 3000;
        }
    };

    // =========================================================================
    // 🔑 TỰ ĐỘNG BYPASS KEY BẢN QUYỀN
    // =========================================================================
    const autoBypassKey = () => {
        isKeyVerified = true;
        addLog("🔑 Đã tự động xác thực bản quyền VIP cho NQT ", "green");
    };

    // =========================================================================
    // 📝 HỆ THỐNG GHI NHẬT KÝ (LOGS)
    // =========================================================================
    const addLog = (text, type = "white") => {
        const logArea = document.getElementById('log-area');
        const logAreaOuter = document.getElementById('log-area-outer');
        if (!logArea) return;

        const timestamp = new Date().toLocaleTimeString('en-US', { hour12: false });
        let typeClass = "text-white";
        if (type === "green") typeClass = "text-green";
        else if (type === "red") typeClass = "text-red";
        else if (type === "yellow") typeClass = "text-yellow";
        else if (type === "blue") typeClass = "text-blue";

        const logEntry = document.createElement('div');
        logEntry.className = "log-entry";
        logEntry.innerHTML = `<span class="log-timestamp">[${timestamp}]</span> <span class="${typeClass}">${text}</span>`;
        logArea.appendChild(logEntry);

        // Tự động cuộn xuống dưới cùng
        logAreaOuter.scrollTop = logAreaOuter.scrollHeight;
    };

    // =========================================================================
    // 🤖 HỆ THỐNG THÔNG BÁO QUA TELEGRAM BOT
    // =========================================================================
    const sendTelegramNotification = async (message) => {
        const chatIdInput = document.getElementById('tgChatId');
        if (!chatIdInput) return;
        const chatId = chatIdInput.value.trim();
        if (!chatId) return;

        const url = `https://api.telegram.org/bot${TG_BOT_TOKEN}/sendMessage?chat_id=${chatId}&text=${encodeURIComponent(message)}`;
        try {
            await fetch(url);
        } catch (e) {
            console.error("Lỗi gửi thông báo Telegram:", e);
        }
    };

    // =========================================================================
    // 🩺 KIỂM TRA TÀI KHOẢN ĐÃ CHẾT (isDie)
    // =========================================================================
    const checkIsDie = () => {
        const title = document.title;
        const dieIndicators = [
            "Content isn't available",
            "Không tìm thấy nội dung",
            "Trang này không khả dụng",
            "This page isn't available",
            "Page Not Found"
        ];

        for (const indicator of dieIndicators) {
            if (title.includes(indicator)) {
                return true;
            }
        }
        return false;
    };

    // =========================================================================
    // ⚡ GIẢ LẬP TƯƠNG TÁC DOM & CLICK CAO CẤP
    // =========================================================================
    const getElementByXpath = (xpath) => {
        try {
            const result = document.evaluate(xpath, document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null);
            return result.singleNodeValue;
        } catch (e) {
            return null;
        }
    };

    const simulateClick = (element) => {
        try {
            // Loại bỏ aria-hidden để click được các nút ẩn
            const hiddenParent = element.closest('[aria-hidden="true"]');
            if (hiddenParent) {
                hiddenParent.removeAttribute('aria-hidden');
            }

            element.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'nearest' });

            const events = ['mousedown', 'mouseup', 'click'];
            for (const name of events) {
                const event = new MouseEvent(name, {
                    bubbles: true,
                    cancelable: true,
                    view: window
                });
                element.dispatchEvent(event);
            }
            return true;
        } catch (e) {
            return false;
        }
    };

    const simulateInput = (element, val) => {
        try {
            element.focus();
            element.value = val;

            // Bypass React virtual DOM value setter
            const valTracker = element._valueTracker;
            if (valTracker) {
                valTracker.setValue(val);
            }

            element.dispatchEvent(new Event('input', { bubbles: true }));
            element.dispatchEvent(new Event('change', { bubbles: true }));
            return true;
        } catch (e) {
            return false;
        }
    };

    const isPageLoading = () => {
        const loadingSelectors = [
            '[role="progressbar"]',
            'img[src*="loading"]',
            'i[class*="loading"]'
        ];
        for (const sel of loadingSelectors) {
            const el = document.querySelector(sel);
            if (el && el.offsetParent !== null) {
                return true;
            }
        }
        return false;
    };

    // Special Action: Chọn kết quả tìm kiếm "Meta"
    const clickMetaSearchResult = async () => {
        const xpathSelectors = [
            "div[role='listbox'] span",
            "ul[role='listbox'] span",
            "div[role='presentation'] span"
        ];

        for (const selector of xpathSelectors) {
            const elements = document.querySelectorAll(selector);
            for (const el of elements) {
                if (el.innerText.trim().includes("Meta")) {
                    el.style.border = "2px solid red";
                    simulateClick(el);
                    return true;
                }
            }
        }
        return false;
    };

    // =========================================================================
    // 🔄 VÒNG LẶP CHẠY AUTOMATION CHÍNH (MAIN LOOP)
    // =========================================================================
    const sleep = (ms) => new Promise(r => setTimeout(r, ms));

    const updateProgressBar = (percent) => {
        const fill = document.querySelector('#progress-bar-fill');
        if (fill) fill.style.width = `${percent}%`;
    };

    const startTool = async () => {
        if (isRunning) return;
        isRunning = true;
        stopRequested = false;

        const btnStart = document.getElementById('btn-start-resume');
        btnStart.innerText = "⏸ TẠM DỪNG";
        btnStart.style.background = "linear-gradient(45deg, #00FFCC, #0099FF)";
        btnStart.style.color = "#000";

        addLog("🚀 Khởi chạy quá trình tự động báo cáo...", "green");
        await sendTelegramNotification(`🚀 [TDungX BOT - BẮT ĐẦU CHẠY]\n🔗 Link: ${window.location.href}\n📊 Trạng thái: Đang tiến hành báo cáo...`);

        // Vòng lặp báo cáo chính
        while (isRunning && !stopRequested) {
            loopCount++;
            document.getElementById('current-loop-count').innerText = loopCount;

            // Kiểm tra nick die ngay đầu vòng
            if (checkIsDie()) {
                addLog("🎉 ACC ĐÃ DIE! Dừng tool lập tức.", "green");
                await sendTelegramNotification(`🎉 [THÀNH CÔNG - ACC ĐÃ DIE]\n🔗 Link: ${window.location.href}\n🛑 Tool đã tự động dừng!`);
                stopTool();
                break;
            }

            addLog(`🔄 Bắt đầu Vòng báo cáo thứ ${loopCount}...`, "blue");

            // Chạy qua 54 bước báo cáo
            for (let i = 0; i < reportActions.length; i++) {
                if (!isRunning || stopRequested) break;

                const action = reportActions[i];
                document.getElementById('current-task-name').innerText = `Đang xử lý: ${action.name}`;
                updateProgressBar(Math.round(((i + 1) / reportActions.length) * 100));

                let success = false;

                // Xử lý Special Action
                if (action.specialAction === "CLICK_META_RESULT") {
                    await sleep(1500); // Đợi kết quả tìm kiếm hiện ra
                    success = await clickMetaSearchResult();
                } else if (action.xpath) {
                    const el = getElementByXpath(action.xpath);
                    if (el) {
                        el.style.border = "2px solid #00F2FE"; // Highlight viền xanh dương khi bắt đầu xử lý
                        await sleep(500);

                        if (action.inputData !== undefined) {
                            // Là bước nhập dữ liệu
                            success = simulateInput(el, action.inputData);
                            if (success) {
                                // Gửi kèm phím Enter để kích hoạt tìm kiếm
                                el.dispatchEvent(new KeyboardEvent('keydown', { bubbles: true, key: 'Enter', keyCode: 13 }));
                            }
                        } else {
                            // Nút click thông thường
                            success = simulateClick(el);
                        }

                        if (success) {
                            el.style.border = "2px solid #00ff88"; // Highlight viền xanh lá khi thành công
                        }
                    }
                }

                if (success) {
                    addLog(`[Bước ${action.step}] Hoàn thành: ${action.name}`, "green");
                } else {
                    addLog(`[Bước ${action.step}] Bỏ qua / Không thấy: ${action.name}`, "yellow");
                }

                // Chờ trang load (progressbar, spinner biến mất)
                let loadCheckCount = 0;
                while (isPageLoading() && loadCheckCount < 10) {
                    await sleep(1000);
                    loadCheckCount++;
                }

                // Trễ tùy chọn của bước
                await sleep(stepDelay);
            }

            // Kết thúc 1 vòng báo cáo thành công
            reportCount++;
            document.getElementById('total-reports-count').innerText = reportCount;
            addLog(`✅ Đã báo cáo xong Vòng thứ ${loopCount}!`, "green");
            await sendTelegramNotification(`✅ Đã báo cáo xong Vòng thứ ${loopCount} cho tài khoản!`);

            // Kiểm tra lại nick die sau khi hoàn tất vòng
            if (checkIsDie()) {
                addLog("🎉 ACC ĐÃ DIE SAU VÒNG BÁO CÁO! Dừng tool.", "green");
                await sendTelegramNotification(`🎉 [THÀNH CÔNG - ACC ĐÃ DIE]\n🔗 Link: ${window.location.href}\n🛑 Dừng sau ${loopCount} vòng lặp!`);
                stopTool();
                break;
            }

            addLog("⌛ Nghỉ 3 giây chuẩn bị sang vòng mới...", "yellow");
            await sleep(3000);
        }
    };

    const pauseTool = () => {
        isRunning = false;
        const btnStart = document.getElementById('btn-start-resume');
        btnStart.innerText = "▶ TIẾP TỤC CHẠY";
        btnStart.style.background = "linear-gradient(45deg, #FF007F, #FF7F00)";
        btnStart.style.color = "#fff";
        addLog("⏸ Đã tạm dừng hoạt động tool.", "yellow");
    };

    const stopTool = () => {
        isRunning = false;
        stopRequested = true;

        const btnStart = document.getElementById('btn-start-resume');
        btnStart.innerText = "▶ BẮT ĐẦU CHẠY";
        btnStart.style.background = "linear-gradient(45deg, #FF007F, #FF7F00)";
        btnStart.style.color = "#fff";

        document.getElementById('current-task-name').innerText = "Đã dừng hoàn toàn.";
        updateProgressBar(0);
        addLog("⏹ Đã dừng hoàn toàn tool.", "red");
    };

    // =========================================================================
    // 🚀 KHỞI TẠO TOOL KHI TRANG SẴN SÀNG
    // =========================================================================
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initUI);
    } else {
        initUI();
    }

})();
