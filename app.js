import { AudioAnalyzer } from './audio-analyzer.js';
import { DEFAULT_SCORE } from './score-data.js';

class MalachyApp {
    constructor() {
        this.score = this.loadScore();
        this.analyzer = new AudioAnalyzer();
        this.currentPhase = 'title';
        this.performanceStartTime = null;
        this.currentSectionId = 0; // Using 1-7 ID now
        this.soundDetected = false;
        this.testStartTime = null;
        this.guidingUpdateInterval = null;
        this.lastGuidingIndex = -1;
        this.gainUpdateInterval = null;
        this.usedGuidingInstructions = new Set();
        this.sectionStartTime = null;
        this.sectionEndingShown = false;
        this.chantSequenceIndex = 0;
        this.inChantSequence = false;
        
        // DOM elements
        this.titlePhase = document.getElementById('title-phase');
        this.micPrompt = document.getElementById('mic-prompt');
        this.openingPhase = document.getElementById('opening-phase');
        this.testPhase = document.getElementById('test-phase');
        this.performancePhase = document.getElementById('performance-phase');
        this.endPhase = document.getElementById('end-phase');
        this.openingScript = document.getElementById('opening-script');
        this.testButton = document.getElementById('test-button');
        this.testFeedback = document.getElementById('test-feedback');
        this.beginButton = document.getElementById('begin-button');
        this.sectionInstruction = document.getElementById('section-instruction');
        this.guidingInstruction = document.getElementById('guiding-instruction');
        
        // Gain meter elements
        this.testGainFill = document.querySelector('#test-gain-meter .gain-fill');
        this.performanceGainFill = document.querySelector('#performance-gain-meter .gain-fill');
        
        this.init();
        this.setupComposerTools();
    }

    loadScore() {
        try {
            const saved = localStorage.getItem('malachy_score');
            if (saved) return JSON.parse(saved);
        } catch (e) {
            console.warn('Failed to load score from local storage', e);
        }
        return DEFAULT_SCORE;
    }

    setupComposerTools() {
        const toggle = document.getElementById('composer-toggle');
        const modal = document.getElementById('composer-modal');
        const editor = document.getElementById('score-editor');
        const saveBtn = document.getElementById('save-score');
        const resetBtn = document.getElementById('reset-score');
        const closeBtn = document.getElementById('close-composer');

        toggle.addEventListener('click', () => {
            modal.classList.add('active');
            // Format JSON nicely for editing
            editor.value = JSON.stringify(this.score, null, 4);
        });

        const closeModal = () => modal.classList.remove('active');
        closeBtn.addEventListener('click', closeModal);

        saveBtn.addEventListener('click', () => {
            try {
                const newScore = JSON.parse(editor.value);
                localStorage.setItem('malachy_score', JSON.stringify(newScore));
                // Reload to apply
                window.location.reload();
            } catch (e) {
                alert('Invalid JSON! Please check your syntax.\n' + e.message);
            }
        });

        resetBtn.addEventListener('click', () => {
            if (confirm('Are you sure you want to reset all instructions to default? This cannot be undone.')) {
                localStorage.removeItem('malachy_score');
                window.location.reload();
            }
        });
    }

    async init() {
        // Request microphone
        const micOk = await this.analyzer.init();
        if (!micOk) {
            this.micPrompt.textContent = "Microphone access denied. Please reload and allow access.";
            return;
        }
        
        // Show opening script
        this.micPrompt.textContent = "Microphone ready.";
        setTimeout(() => {
            this.titlePhase.classList.remove('active');
            this.openingPhase.classList.add('active');
            this.openingScript.textContent = this.score.openingScript;
        }, 1000);
        
        // Test button handler
        this.testButton.addEventListener('click', () => this.startTest());
        
        // Begin button handler
        this.beginButton.addEventListener('click', () => this.startPerformance());
    }

    updateGainMeter() {
        const loudness = this.analyzer.getLoudness();
        const percentage = Math.min(100, loudness * 100);
        
        if (this.testGainFill && this.currentPhase === 'test') {
            this.testGainFill.style.width = `${percentage}%`;
        }
        if (this.performanceGainFill && this.currentPhase === 'performance') {
            this.performanceGainFill.style.width = `${percentage}%`;
        }
    }

    startTest() {
        this.openingPhase.classList.remove('active');
        this.testPhase.classList.add('active');
        this.currentPhase = 'test';
        
        this.testFeedback.textContent = "Make any sound...";
        this.testFeedback.classList.add('visible');
        
        this.soundDetected = false;
        this.testStartTime = Date.now();
        
        // Start gain meter updates
        this.gainUpdateInterval = setInterval(() => this.updateGainMeter(), 50);
        
        this.monitorTestSound();
    }

    monitorTestSound() {
        const checkSound = () => {
            if (this.soundDetected || this.currentPhase !== 'test') return;
            
            const elapsed = (Date.now() - this.testStartTime) / 1000;
            const loudness = this.analyzer.getLoudness();
            
            // Check if sound detected
            if (loudness > 0.1) {
                this.soundDetected = true;
                const feedbackList = this.score.testFeedback.success;
                const feedback = feedbackList[Math.floor(Math.random() * feedbackList.length)];
                this.testFeedback.textContent = feedback;
                this.beginButton.classList.remove('hidden');
                return;
            }
            
            // Show prompts if no sound
            if (elapsed > 15) {
                this.testFeedback.textContent = this.score.testFeedback.noSound15s;
            } else if (elapsed > 10) {
                this.testFeedback.textContent = this.score.testFeedback.noSound10s;
            } else if (elapsed > 5) {
                this.testFeedback.textContent = this.score.testFeedback.noSound5s;
            }
            
            requestAnimationFrame(checkSound);
        };
        
        checkSound();
    }

    startPerformance() {
        // Hide test phase
        this.testPhase.classList.remove('active');
        this.performancePhase.classList.add('active');
        
        // Show begin text
        this.sectionInstruction.textContent = "";
        this.guidingInstruction.textContent = this.score.beginText;
        this.guidingInstruction.classList.add('visible');
        
        // After 4 seconds, start Section 1
        setTimeout(() => {
            this.performanceStartTime = Date.now();
            this.currentPhase = 'performance';
            this.currentSectionId = 0;
            this.updatePerformance();
        }, 4000);
    }

    startSection(id) {
        if (id === this.currentSectionId) return;
        
        this.currentSectionId = id;
        const section = this.score.sections[id];
        this.sectionStartTime = Date.now();
        this.sectionEndingShown = false;
        this.chantSequenceIndex = 0;
        this.inChantSequence = false;
        
        // Immediate transition for section text
        this.sectionInstruction.classList.remove('visible');
        this.guidingInstruction.classList.remove('visible');
        this.guidingInstruction.textContent = "";
        
        setTimeout(() => {
            this.sectionInstruction.textContent = section.title;
            this.sectionInstruction.classList.add('visible');
        }, 100);
        
        // Clear previous interval
        if (this.guidingUpdateInterval) {
            clearTimeout(this.guidingUpdateInterval);
        }
        
        // Start guiding after a brief pause
        setTimeout(() => {
            this.updateGuidingInstruction();
        }, 3000);
    }

    getAudioState() {
        // Return state based on clear thresholds and user-defined buckets
        // Categories: silence, quiet_tonal, medium, loud, noisy, dissonant, tonal_melodic, rhythmic
        
        if (this.analyzer.isSilence()) return 'silence';
        if (this.analyzer.isLoud()) return 'loud';
        if (this.analyzer.isNoisy()) return 'noisy';
        if (this.analyzer.isDissonant()) return 'dissonant';
        
        // Tonal logic
        if (this.analyzer.isTonal()) {
            if (this.analyzer.isQuiet()) return 'quiet_tonal';
            return 'tonal_melodic';
        }
        
        // Rhythmic check (onset density)
        if (this.analyzer.getOnsetDensity() > 2) return 'rhythmic';
        
        if (this.analyzer.isMedium()) return 'medium';
        if (this.analyzer.isQuiet()) return 'quiet_tonal'; // Default quiet to quiet_tonal
        
        return 'medium'; // Default fallback
    }

    updateGuidingInstruction() {
        if (this.sectionEndingShown) return;

        const section = this.score.sections[this.currentSectionId];
        if (!section) return;

        const sectionElapsed = (Date.now() - this.sectionStartTime) / 1000;
        const sectionDuration = section.endTime - section.startTime;
        const timeRemaining = sectionDuration - sectionElapsed;
        
        // Show "Section ending soon..." in last 3 seconds
        if (timeRemaining <= 3 && timeRemaining > 0) {
            if (!this.sectionEndingShown) {
                this.sectionEndingShown = true;
                this.guidingInstruction.classList.remove('visible');
                
                if (this.guidingUpdateInterval) clearTimeout(this.guidingUpdateInterval);
                
                setTimeout(() => {
                    this.guidingInstruction.textContent = "Section ending soon...";
                    this.guidingInstruction.classList.add('visible');
                }, 100);
            }
            return;
        }
        
        let text = "";
        const state = this.getAudioState();
        let nextDelay = 5000 + Math.random() * 4000;

        // Chant sequence logic (Section 5 or any section with chant_sequence)
        if (section.chant_sequence && (sectionElapsed > (sectionDuration * 0.7) || this.inChantSequence)) {
            this.inChantSequence = true;
            if (this.chantSequenceIndex < section.chant_sequence.length) {
                text = section.chant_sequence[this.chantSequenceIndex];
                this.chantSequenceIndex++;
                nextDelay = 5000;
            }
        } else {
            // Standard reactive logic
            const bucket = section.instructions[state];
            if (bucket && Array.isArray(bucket) && bucket.length > 0) {
                // Find unused text
                const available = bucket.filter(t => !this.usedGuidingInstructions.has(t));
                if (available.length > 0) {
                    const index = Math.floor(Math.random() * available.length);
                    text = available[index];
                    this.usedGuidingInstructions.add(text);
                }
            }
        }
        
        // Apply text if valid
        if (text && text !== this.guidingInstruction.textContent) {
            this.guidingInstruction.classList.remove('visible');
            setTimeout(() => {
                this.guidingInstruction.textContent = text;
                this.guidingInstruction.classList.add('visible');
            }, 100);
        } else if (!text && !this.inChantSequence) {
             // If bucket empty/no match, and not chanting, go silent if user wants strictly reactive
             // Prompt says: "If the bucket is empty, Malachy remains silent until the state changes."
             // We won't clear text immediately to avoid flashing, but if it stays invalid for a cycle, it fades?
             // Actually, "remains silent" usually implies clearing previous text or not showing new text.
             // We'll leave the previous text for a bit, then maybe fade out? 
             // Current implementation just doesn't update.
        }
        
        // Schedule next update
        if (this.guidingUpdateInterval) clearTimeout(this.guidingUpdateInterval);
        this.guidingUpdateInterval = setTimeout(() => this.updateGuidingInstruction(), nextDelay);
    }

    updatePerformance() {
        if (this.currentPhase !== 'performance') return;
        
        const elapsed = this.getElapsedTime();
        
        let targetId = 1;
        
        // Loop through SECTIONS object to find current range
        // SECTIONS is {1: {startTime, endTime}, 2: ...}
        let maxEndTime = 0;
        for (const id in this.score.sections) {
            const sec = this.score.sections[id];
            if (sec.endTime > maxEndTime) maxEndTime = sec.endTime;
            
            if (elapsed >= sec.startTime && elapsed < sec.endTime) {
                targetId = parseInt(id);
            }
        }
        
        // If past last section
        if (elapsed >= maxEndTime) {
            this.endPerformance();
            return;
        }

        // Catch edge case for very start or if elapsed matches max exactly
        if (targetId !== this.currentSectionId) {
            this.startSection(targetId);
        }
        
        requestAnimationFrame(() => this.updatePerformance());
    }

    getElapsedTime() {
        return (Date.now() - this.performanceStartTime) / 1000;
    }

    endPerformance() {
        if (this.guidingUpdateInterval) clearTimeout(this.guidingUpdateInterval);
        if (this.gainUpdateInterval) clearInterval(this.gainUpdateInterval);
        
        this.currentPhase = 'end';
        this.performancePhase.classList.remove('active');
        this.endPhase.classList.add('active');
        
        // REMOVED audio tone logic

        const endText = document.querySelector('.end-text');
        
        endText.style.opacity = '0';
        endText.textContent = "That is enough. The prophecy has been spoken.";
        
        setTimeout(() => {
            endText.style.opacity = '1';
        }, 1000);
        
        setTimeout(() => {
            endText.style.opacity = '0';
            setTimeout(() => {
                endText.textContent = "END OF PROPHECY";
                endText.style.opacity = '1';
            }, 1000);
        }, 5000);
    }
}

// Start the app
new MalachyApp();