// *BUG SYSTEM (Low/Medium/Hard Exploits)*
class BugSystem {
    constructor() {
        this.bugHistory = [];
        this.bugLevels = {
            low: ["Fake Profile", "Message Spoofing"],
            medium: ["Encryption Bypass", "Fake Call Logs"],
            hard: ["Full-Device Exploit", "Session Hijack"]
        };
    }

    addBug(user, bug, level) {
        this.bugHistory.push({
            user,
            bug,
            level,
            timestamp: new Date()
        });
        document.getElementById('history-grid').innerHTML += `
            <p>🔹 ${user} | Bug: ${bug} | Level: ${level}</p>
        `;
    }

    exploitBug(level) {
        if (level === 'low') {
            // *Fake Profile Update*
            console.log("[EXPLOIT] Low-Level Fake Profile Sent");
            document.getElementById('chat-box').innerHTML += `<p>🔄 *Fake Profile: @BugTest123* (Target: @Victim)</p>`;
        } else if (level === 'medium') {
            // *Message Encryption Bypass*
            console.log("[EXPLOIT] Medium-Level Encryption Bypass");
            document.getElementById('chat-box').innerHTML += `<p>💥 *Message Encrypted with Fake Key* (Brute-Force)</p>`;
        } else if (level === 'hard') {
            // *Full-Device Exploit*
            console.log("[EXPLOIT] HARD MODE: DEVICE COMPROMISED");
            document.getElementById('chat-box').innerHTML += `<p>💀 *Full-Device Access Granted* (Critical)</p>`;
        }
    }
}

const bugSystem = new BugSystem();

// *TOOLS (Exploit Cheat Sheet)*
class Tools {
    constructor() {
        this.tools = [
            { name: "Fake Call Logs", action: () => console.log("[TOOL] Fake Call Logs Generated") },
            { name: "Remote Keylogger", action: () => console.log("[TOOL] Keylogger Active") },
            { name: "Session Hijack", action: () => console.log("[TOOL] Session Hijack Attempt") }
        ];
    }

    triggerTool(toolName) {
        const tool = this.tools.find(t => t.name === toolName);
        if (tool) {
            tool.action();
            document.getElementById('chat-box').innerHTML += `<p>🛠️ *${toolName} Activated* (Exploit Mode)</p>`;
        }
    }
}

const tools = new Tools();

// *INTERACTIVE BUG SELECTION*
document.querySelectorAll('.bug-card').forEach(card => {
    card.addEventListener('click', () => {
        const level = card.getAttribute('data-level');
        bugSystem.exploitBug(level);
        bugSystem.addBug("System", `Bug: ${level}`, level);
    });
});

// *TOOL TRIGGER*
document.querySelectorAll('.tool-item').forEach(item => {
    item.addEventListener('click', () => {
        tools.triggerTool(item.querySelector('h3').textContent);
    });
});
