/**
 * ============================================================================
 * REHAAN MOHIUDDIN MOHAMMED — PORTFOLIO ENGINE
 * Interactive Mini-Terminal, Spotlight Palette (⌘K), Bento Filters & Observers
 * ============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
    // ------------------------------------------------------------------------
    // 1. Theme Toggle & State Management
    // ------------------------------------------------------------------------
    const themeToggle = document.getElementById('themeToggle');
    const root = document.documentElement;

    function setTheme(newTheme) {
        root.setAttribute('data-theme', newTheme);
        try {
            localStorage.setItem('theme', newTheme);
        } catch (e) {
            // LocalStorage might be disabled in private browsing
        }
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const current = root.getAttribute('data-theme') || 'dark';
            const target = current === 'dark' ? 'light' : 'dark';
            setTheme(target);
        });
    }

    // ------------------------------------------------------------------------
    // 2. Typing Role Carousel in Hero
    // ------------------------------------------------------------------------
    const typingElement = document.getElementById('typingText');
    const roles = [
        'WebAssembly & Systems Applications',
        'Client-Side Compilers & PWAs',
        'Scala 3 & Functional Architecture',
        'Computer Vision & Real-Time AI',
        'Low-Latency Systems & JVM Tuning'
    ];

    let roleIdx = 0;
    let charIdx = 0;
    let isDeleting = false;
    let typingTimer = null;

    function typeLoop() {
        if (!typingElement) return;

        const currentRole = roles[roleIdx];

        if (isDeleting) {
            charIdx--;
            typingElement.textContent = currentRole.substring(0, charIdx);
        } else {
            charIdx++;
            typingElement.textContent = currentRole.substring(0, charIdx);
        }

        let speed = isDeleting ? 40 : 80;

        if (!isDeleting && charIdx === currentRole.length) {
            speed = 2200; // Pause at full word
            isDeleting = true;
        } else if (isDeleting && charIdx === 0) {
            isDeleting = false;
            roleIdx = (roleIdx + 1) % roles.length;
            speed = 400; // Pause before typing next
        }

        if (!document.hidden) {
            typingTimer = setTimeout(typeLoop, speed);
        }
    }

    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            clearTimeout(typingTimer);
        } else {
            typeLoop();
        }
    });

    typeLoop();

    // ------------------------------------------------------------------------
    // 3. Interactive Mini-Terminal Widget
    // ------------------------------------------------------------------------
    const terminalOutput = document.getElementById('terminalOutput');
    const terminalInput = document.getElementById('terminalInput');
    const terminalForm = document.getElementById('terminalForm');
    const terminalChips = document.querySelectorAll('.term-chip, .term-cmd-highlight');

    const commandHistory = [];
    let historyIndex = -1;

    const terminalCommands = {
        help: () => `Available CLI commands:
  • <span class="term-highlight">projects</span>   : Inspect featured software engineering implementations
  • <span class="term-highlight">skills</span>     : Display technical competencies & language stack
  • <span class="term-highlight">education</span>  : Show dual degree details & academic distinction
  • <span class="term-highlight">resume</span>     : Download / View official PDF resume
  • <span class="term-highlight">whoami</span>     : Executive developer identity & summary
  • <span class="term-highlight">contact</span>    : Print direct recruitment channels
  • <span class="term-highlight">clear</span>      : Clear the terminal console`,

        whoami: () => `Rehaan Mohiuddin Mohammed
Software Engineering Undergraduate @ Sunway University & Lancaster University (UK)
Academic Standing: 3.64 / 4.00 CGPA &bull; 4-Semester Dean's List Awardee
Core Interests: Client-Side WebAssembly, Systems Architecture, Computer Vision, JVM Performance.`,

        projects: () => `Featured Engineering Implementations:
1. <span class="term-highlight">PyTodo</span> (WebAssembly & PWA)
   &bull; In-browser terminal compiling Python to Wasm via Pyodide (<16ms ANSI pipeline).
   &bull; Live demo: <a href="https://pytodo.netlify.app" target="_blank" style="color:#38bdf8;text-decoration:underline;">pytodo.netlify.app</a>
2. <span class="term-highlight">Bantuan</span> (Scala 3 & ScalaFX)
   &bull; Cash-aid platform with algebraic data types & 18 automated ScalaTest specs (100% pass).
3. <span class="term-highlight">H.A.N.D.</span> (Computer Vision)
   &bull; Real-time 21 hand landmarks tracking at 30+ FPS via MediaPipe & OpenCV (-65% jitter EMA).
4. <span class="term-highlight">Systems & GC Tuning</span> (Java 21 & Tailscale)
   &bull; Server tuning with G1GC (-45% pause spikes) across encrypted WireGuard mesh VPN.`,

        skills: () => `Technical Skill Matrix:
&bull; Languages: Python, Java 21, Scala 3, JavaScript (ES6+), SQL (Postgres, SQLite), C#, Bash
&bull; Systems & Web: WebAssembly (Pyodide), xterm.js, OpenCV, MediaPipe, ScalaFX 23, PWA
&bull; DevOps & Tools: Linux, Git/GitHub, sbt, Maven, JVM G1GC Tuning, Tailscale WireGuard
&bull; Disciplines: Test-Driven Development (TDD), ScalaTest, Query Plan Cost Analysis`,

        education: () => `Sunway University & Lancaster University (UK)
Degree: Bachelor of Software Engineering (Hons.) &bull; Dual Degree Programme
Expected Graduation: August 2027 &bull; CGPA: 3.64 / 4.00
Honors: Dean's List Award (4 Semesters: Sep 2024, Apr 2025, Feb 2026, Apr 2026)
Distinction: CBSE Senior School Certificate (Computer Science 95/100, English 95/100)`,

        resume: () => {
            window.open('Rehaan_Mohammed_SWE_Resume.pdf', '_blank');
            return `Opening official resume: <a href="Rehaan_Mohammed_SWE_Resume.pdf" target="_blank" style="color:#38bdf8;text-decoration:underline;">Rehaan_Mohammed_SWE_Resume.pdf</a>`;
        },

        contact: () => `Direct Recruitment Channels:
&bull; Email: <a href="mailto:rehaanmohiuddinmohammed@gmail.com" style="color:#38bdf8;">rehaanmohiuddinmohammed@gmail.com</a>
&bull; Phone/WhatsApp: +60 17-707 0448 (Selangor, Malaysia)
&bull; GitHub: <a href="https://github.com/ignRean" target="_blank" style="color:#38bdf8;">github.com/ignRean</a>
&bull; LinkedIn: <a href="https://www.linkedin.com/in/mohd-rehaan-a8b16533a/" target="_blank" style="color:#38bdf8;">linkedin.com/in/mohd-rehaan</a>`,

        ls: () => `Directory contents of ~:
drwxr-xr-x  projects/
drwxr-xr-x  skills/
drwxr-xr-x  education/
drwxr-xr-x  certifications/
-rw-r--r--  Rehaan_Mohammed_SWE_Resume.pdf
-rw-r--r--  contact.txt
Tip: Type <span class="term-highlight">'cat resume'</span> to open resume directly!`,

        dir: () => terminalCommands.ls(),

        pwd: () => `/home/rehaan/portfolio (Sunway & Lancaster Dual Degree)`,

        cat: () => `Usage: <span class="term-highlight">'cat resume'</span> to open official Software Engineer resume.`,

        sudo: () => `<span style="color:#ef4444;">rehaan is not in the sudoers file. This incident will be reported to the Consortium :)</span>`,

        date: () => new Date().toUTCString(),

        clear: () => {
            if (terminalOutput) {
                terminalOutput.innerHTML = '';
            }
            return null;
        }
    };

    function appendTerminalOutput(cmd, outputHtml) {
        if (!terminalOutput) return;

        const cmdLine = document.createElement('div');
        cmdLine.className = 'term-line';
        cmdLine.innerHTML = `<span class="term-prompt">rehaan@sunway:~$</span> <span class="term-cmd">${escapeHtml(cmd)}</span>`;
        terminalOutput.appendChild(cmdLine);

        if (outputHtml) {
            const respLine = document.createElement('div');
            respLine.className = 'term-line term-response';
            respLine.innerHTML = outputHtml;
            terminalOutput.appendChild(respLine);
        }

        terminalOutput.scrollTop = terminalOutput.scrollHeight;
    }

    function executeCommand(rawCmd) {
        const cmd = rawCmd.trim().toLowerCase();
        if (!cmd) return;

        commandHistory.push(rawCmd);
        historyIndex = commandHistory.length;

        if (cmd === 'clear') {
            terminalCommands.clear();
            return;
        }

        if (cmd === 'cat resume') {
            const result = terminalCommands.resume();
            appendTerminalOutput(rawCmd, result);
            return;
        }

        if (terminalCommands[cmd]) {
            const result = terminalCommands[cmd]();
            appendTerminalOutput(rawCmd, result);
        } else {
            appendTerminalOutput(rawCmd, `command not found: <span style="color:#ef4444;">${escapeHtml(cmd)}</span>. Type <span class="term-highlight">'help'</span> for available options.`);
        }
    }

    if (terminalForm && terminalInput) {
        terminalForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const val = terminalInput.value;
            terminalInput.value = '';
            executeCommand(val);
        });

        terminalInput.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowUp') {
                if (historyIndex > 0) {
                    historyIndex--;
                    terminalInput.value = commandHistory[historyIndex];
                }
                e.preventDefault();
            } else if (e.key === 'ArrowDown') {
                if (historyIndex < commandHistory.length - 1) {
                    historyIndex++;
                    terminalInput.value = commandHistory[historyIndex];
                } else {
                    historyIndex = commandHistory.length;
                    terminalInput.value = '';
                }
                e.preventDefault();
            }
        });
    }

    terminalChips.forEach(chip => {
        chip.addEventListener('click', () => {
            const cmd = chip.dataset.cmd;
            if (cmd) {
                executeCommand(cmd);
                if (terminalInput) {
                    terminalInput.focus();
                }
            }
        });
    });

    function escapeHtml(str) {
        return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    // ------------------------------------------------------------------------
    // 4. Real-time Spotlight Command Palette (⌘K / Ctrl+K)
    // ------------------------------------------------------------------------
    const cmdTrigger = document.getElementById('cmdTrigger');
    const cmdBackdrop = document.getElementById('commandPaletteBackdrop');
    const cmdInput = document.getElementById('commandInput');
    const cmdResults = document.getElementById('commandResults');

    const searchableItems = [
        // Navigation
        { group: 'Navigation', title: 'Go to Home', desc: 'Hero section, summary, and mini-terminal', action: () => scrollToSection('home') },
        { group: 'Navigation', title: 'Go to Education', desc: 'Dual degree & 4x Dean\'s List awards', action: () => scrollToSection('education') },
        { group: 'Navigation', title: 'Go to Skills', desc: 'Engineering stack & languages matrix', action: () => scrollToSection('skills') },
        { group: 'Navigation', title: 'Go to Projects', desc: 'Filterable bento grid of systems work', action: () => scrollToSection('projects') },
        { group: 'Navigation', title: 'Go to Certifications', desc: 'Huawei HCIA-AI & AWS Agentic AI certificates', action: () => scrollToSection('certifications') },
        { group: 'Navigation', title: 'Go to Contact', desc: 'Direct email, phone, and recruitment channels', action: () => scrollToSection('contact') },

        // Projects
        { group: 'Projects', title: 'PyTodo (WebAssembly PWA)', desc: 'Client-side Python terminal with sub-16ms ANSI stream', action: () => scrollToProject('pytodo') },
        { group: 'Projects', title: 'Bantuan (Scala 3 Distribution)', desc: 'Algebraic data types, 18 ScalaTest unit specs', action: () => scrollToProject('bantuan') },
        { group: 'Projects', title: 'H.A.N.D. (Computer Vision)', desc: '21 3D hand landmarks tracking with OpenCV & MediaPipe', action: () => scrollToProject('hand') },
        { group: 'Projects', title: 'Self-Hosted Infrastructure', desc: 'JVM G1GC tuning (-45% pause times) & Tailscale VPN', action: () => scrollToProject('infra') },
        { group: 'Projects', title: 'RDBMS Query Optimization', desc: 'IEEE research paper on B-Tree vs Hash indexing', action: () => scrollToProject('rdbms') },

        // Actions
        { group: 'Actions', title: 'Download Resume (PDF)', desc: 'Official Software Engineer Resume', action: () => window.open('Rehaan_Mohammed_SWE_Resume.pdf', '_blank') },
        { group: 'Actions', title: 'Toggle Theme', desc: 'Switch between Frosted Light and Dark mode', action: () => themeToggle && themeToggle.click() },
        { group: 'Actions', title: 'Copy Email Address', desc: 'rehaanmohiuddinmohammed@gmail.com', action: () => copyEmail() }
    ];

    let currentSelectedIdx = 0;
    let filteredItems = [...searchableItems];

    function openCommandPalette() {
        if (!cmdBackdrop) return;
        cmdBackdrop.classList.add('active');
        currentSelectedIdx = 0;
        if (cmdInput) {
            cmdInput.value = '';
            cmdInput.focus();
        }
        renderCommandResults();
    }

    function closeCommandPalette() {
        if (!cmdBackdrop) return;
        cmdBackdrop.classList.remove('active');
    }

    function renderCommandResults() {
        if (!cmdResults) return;

        const query = (cmdInput ? cmdInput.value : '').trim().toLowerCase();
        filteredItems = searchableItems.filter(item => {
            return item.title.toLowerCase().includes(query) ||
                   item.desc.toLowerCase().includes(query) ||
                   item.group.toLowerCase().includes(query);
        });

        if (filteredItems.length === 0) {
            cmdResults.innerHTML = `<div style="padding:20px;text-align:center;color:var(--text-muted);font-size:0.9rem;">No matching commands found.</div>`;
            return;
        }

        if (currentSelectedIdx >= filteredItems.length) {
            currentSelectedIdx = 0;
        }

        let html = '';
        let currentGroup = '';

        filteredItems.forEach((item, index) => {
            if (item.group !== currentGroup) {
                currentGroup = item.group;
                html += `<div class="command-group-heading">${currentGroup}</div>`;
            }

            const isSelected = index === currentSelectedIdx;
            html += `
                <div class="command-item ${isSelected ? 'selected' : ''}" role="option" aria-selected="${isSelected ? 'true' : 'false'}" data-idx="${index}">
                    <div class="command-item-left">
                        <div class="command-icon">
                            ${getGroupIcon(item.group)}
                        </div>
                        <div>
                            <div class="command-title">${escapeHtml(item.title)}</div>
                            <div class="command-subtitle">${escapeHtml(item.desc)}</div>
                        </div>
                    </div>
                </div>
            `;
        });

        cmdResults.innerHTML = html;

        // Auto-scroll selected item into view
        const activeItem = cmdResults.querySelector('.command-item.selected');
        if (activeItem) {
            activeItem.scrollIntoView({ block: 'nearest' });
        }

        cmdResults.querySelectorAll('.command-item').forEach(el => {
            el.addEventListener('click', () => {
                const idx = parseInt(el.dataset.idx, 10);
                if (filteredItems[idx]) {
                    filteredItems[idx].action();
                    closeCommandPalette();
                }
            });
        });
    }

    function getGroupIcon(group) {
        if (group === 'Navigation') {
            return `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"></polyline></svg>`;
        }
        if (group === 'Projects') {
            return `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line></svg>`;
        }
        return `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>`;
    }

    if (cmdTrigger) {
        cmdTrigger.addEventListener('click', openCommandPalette);
    }

    if (cmdBackdrop) {
        cmdBackdrop.addEventListener('click', (e) => {
            if (e.target === cmdBackdrop) {
                closeCommandPalette();
            }
        });
    }

    if (cmdInput) {
        cmdInput.addEventListener('input', () => {
            currentSelectedIdx = 0;
            renderCommandResults();
        });

        cmdInput.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowDown') {
                e.preventDefault();
                if (filteredItems.length > 0) {
                    currentSelectedIdx = (currentSelectedIdx + 1) % filteredItems.length;
                    renderCommandResults();
                }
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                if (filteredItems.length > 0) {
                    currentSelectedIdx = (currentSelectedIdx - 1 + filteredItems.length) % filteredItems.length;
                    renderCommandResults();
                }
            } else if (e.key === 'Enter') {
                e.preventDefault();
                if (filteredItems[currentSelectedIdx]) {
                    filteredItems[currentSelectedIdx].action();
                    closeCommandPalette();
                }
            } else if (e.key === 'Escape') {
                closeCommandPalette();
            }
        });
    }

    document.addEventListener('keydown', (e) => {
        if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
            e.preventDefault();
            if (cmdBackdrop && cmdBackdrop.classList.contains('active')) {
                closeCommandPalette();
            } else {
                openCommandPalette();
            }
        } else if (e.key === 'Escape' && cmdBackdrop && cmdBackdrop.classList.contains('active')) {
            closeCommandPalette();
        }
    });

    function scrollToSection(id) {
        const target = document.getElementById(id);
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }

    function scrollToProject(projectId) {
        const allTab = document.querySelector('.filter-tab[data-filter="all"]');
        const target = document.querySelector(`[data-project="${projectId}"]`);

        // If targeted card is currently hidden by an active filter, reset to 'all'
        if (target && target.style.display === 'none' && allTab) {
            allTab.click();
        }

        setTimeout(() => {
            const card = document.querySelector(`[data-project="${projectId}"]`);
            if (card) {
                card.scrollIntoView({ behavior: 'smooth', block: 'center' });
                card.style.borderColor = 'var(--accent-primary)';
                setTimeout(() => {
                    card.style.borderColor = '';
                }, 1800);
            } else {
                scrollToSection('projects');
            }
        }, 60);
    }

    // ------------------------------------------------------------------------
    // 5. Filterable Bento Project Grid
    // ------------------------------------------------------------------------
    const filterTabs = document.querySelectorAll('.filter-tab');
    const projectCards = document.querySelectorAll('.project-bento-card');

    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            filterTabs.forEach(t => {
                t.classList.remove('active');
                t.setAttribute('aria-selected', 'false');
            });
            tab.classList.add('active');
            tab.setAttribute('aria-selected', 'true');

            const filter = tab.dataset.filter;

            projectCards.forEach(card => {
                if (card._hideTimeout) {
                    clearTimeout(card._hideTimeout);
                    card._hideTimeout = null;
                }
                const category = card.dataset.category;
                const matches = (filter === 'all' || category === filter);

                if (matches) {
                    card.style.display = 'flex';
                    // Force reflow for smooth transition
                    void card.offsetWidth;
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(12px)';
                    card._hideTimeout = setTimeout(() => {
                        card.style.display = 'none';
                        card._hideTimeout = null;
                    }, 220);
                }
            });
        });
    });

    // ------------------------------------------------------------------------
    // 6. One-Click Email Clipboard Copy
    // ------------------------------------------------------------------------
    const copyEmailBtn = document.getElementById('copyEmailBtn');
    const EMAIL_ADDRESS = 'rehaanmohiuddinmohammed@gmail.com';

    function copyEmail() {
        navigator.clipboard.writeText(EMAIL_ADDRESS).then(() => {
            if (copyEmailBtn) {
                copyEmailBtn.classList.add('copied');
                const textSpan = copyEmailBtn.querySelector('.btn-copy-text');
                const orig = textSpan ? textSpan.textContent : 'Copy Email';
                if (textSpan) textSpan.textContent = 'Copied to Clipboard! ✓';
                setTimeout(() => {
                    copyEmailBtn.classList.remove('copied');
                    if (textSpan) textSpan.textContent = orig;
                }, 2400);
            }
        }).catch(err => {
            console.error('Could not copy email: ', err);
        });
    }

    if (copyEmailBtn) {
        copyEmailBtn.addEventListener('click', copyEmail);
    }

    // ------------------------------------------------------------------------
    // 7. Mobile Drawer Navigation
    // ------------------------------------------------------------------------
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileDrawer = document.getElementById('mobileDrawer');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    if (mobileMenuBtn && mobileDrawer) {
        mobileMenuBtn.addEventListener('click', () => {
            const isOpen = mobileDrawer.classList.toggle('active');
            mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
        });

        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileDrawer.classList.remove('active');
                mobileMenuBtn.setAttribute('aria-expanded', 'false');
            });
        });

        document.addEventListener('click', (e) => {
            if (!mobileDrawer.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
                mobileDrawer.classList.remove('active');
                mobileMenuBtn.setAttribute('aria-expanded', 'false');
            }
        });
    }

    // ------------------------------------------------------------------------
    // 8. Zero-Cost Navigation Spy & Scroll Reveal
    // ------------------------------------------------------------------------
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');

    const navObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const currentId = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
                });
            }
        });
    }, {
        rootMargin: '-20% 0px -60% 0px',
        threshold: 0
    });

    sections.forEach(sec => navObserver.observe(sec));

    // Scroll Reveal for Fade-In elements
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.08,
        rootMargin: '0px 0px -40px 0px'
    });

    document.querySelectorAll('.fade-in').forEach(el => revealObserver.observe(el));

    // Scroll Progress Indicator
    const scrollProgressBar = document.getElementById('scrollProgress');
    window.addEventListener('scroll', () => {
        if (!scrollProgressBar) return;
        const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
        if (totalHeight > 0) {
            const percent = (window.scrollY / totalHeight) * 100;
            scrollProgressBar.style.width = `${percent}%`;
            scrollProgressBar.setAttribute('aria-valuenow', Math.round(percent));
        }
    }, { passive: true });

    // ------------------------------------------------------------------------
    // 9. Contact Form Mailto Handler
    // ------------------------------------------------------------------------
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('contactName')?.value || '';
            const email = document.getElementById('contactEmail')?.value || '';
            const message = document.getElementById('contactMessage')?.value || '';

            const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
            const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);

            window.location.href = `mailto:${EMAIL_ADDRESS}?subject=${subject}&body=${body}`;

            const submitBtn = document.getElementById('contactSubmitBtn');
            if (submitBtn) {
                const orig = submitBtn.innerHTML;
                submitBtn.innerHTML = `<span>Opening Email Client... ✓</span>`;
                setTimeout(() => {
                    submitBtn.innerHTML = orig;
                    contactForm.reset();
                }, 3000);
            }
        });
    }

    // ------------------------------------------------------------------------
    // 10. Interactive Skill Highlighting
    // ------------------------------------------------------------------------
    const skillChips = document.querySelectorAll('.skill-chip[data-highlight]');
    skillChips.forEach(chip => {
        const highlightKey = chip.dataset.highlight;
        chip.addEventListener('mouseenter', () => {
            if (highlightKey === 'wasm') highlightCard('pytodo');
            if (highlightKey === 'scala') highlightCard('bantuan');
            if (highlightKey === 'cv') highlightCard('hand');
            if (highlightKey === 'jvm' || highlightKey === 'mesh') highlightCard('infra');
            if (highlightKey === 'rdbms') highlightCard('rdbms');
        });

        chip.addEventListener('mouseleave', () => {
            projectCards.forEach(c => c.style.borderColor = '');
        });
    });

    function highlightCard(projectId) {
        const target = document.querySelector(`[data-project="${projectId}"]`);
        if (target) {
            target.style.borderColor = 'var(--accent-primary)';
        }
    }
});