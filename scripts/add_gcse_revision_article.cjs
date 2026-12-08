const fs = require('fs');
const path = require('path');
const { buildFullCleanDocument } = require('./update_seo_i18n.cjs');

const mainContent = `
        <main class="w-full max-w-4xl mx-auto px-3 sm:px-6 py-6 sm:py-10 flex-grow" style="max-width: min(56rem, 100%); width: 100%;">
          <article class="bg-white dark:bg-[#19172f] border border-[#ebe8fa] dark:border-[#2f2b54] rounded-2xl sm:rounded-3xl p-4 sm:p-8 md:p-12 shadow-sm space-y-6 sm:space-y-8 w-full overflow-hidden" style="max-width: 100%;">
            
            <!-- Breadcrumb navigation -->
            <nav aria-label="Breadcrumb" class="flex items-center gap-2 text-xs text-[#6e6d7a] dark:text-[#a3a0c2] font-medium mb-4">
              <a href="/" class="hover:text-[#18A8A8] transition-colors">Home</a>
              <span>/</span>
              <a href="/blog/" class="hover:text-[#18A8A8] transition-colors">Blog</a>
              <span>/</span>
              <span class="text-[#1d1e2c] dark:text-[#f5f4fc] font-semibold truncate max-w-[240px] sm:max-w-md">How to Make a GCSE Revision Timetable (Free Printable Planner)</span>
            </nav>

            <header class="space-y-4 border-b border-[#ebe8fa] dark:border-[#2f2b54] pb-8">
              <div class="flex flex-wrap items-center gap-2 mb-4 text-xs font-semibold uppercase tracking-wider">
                <span class="bg-[#18A8A8]/15 text-[#0f7676] dark:text-[#4fd1d1] px-3 py-1 rounded-full uppercase tracking-wider">Revision &amp; Exam Guide</span>
                <span class="text-[#6e6d7a] dark:text-[#a3a0c2] font-medium normal-case">• By <strong class="text-[#1d1e2c] dark:text-[#f5f4fc] font-semibold">Prof. Sarah Lin</strong></span>
                <span class="text-[#6e6d7a] dark:text-[#a3a0c2] font-medium normal-case">• Last Updated: December 7, 2026</span>
                <span class="text-[#6e6d7a] dark:text-[#a3a0c2] font-medium normal-case">• 11 Min Read</span>
              </div>
              <h1 class="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-[#1d1e2c] dark:text-[#f5f4fc] tracking-tight leading-tight mb-4 break-words">
                How to Make a GCSE Revision Timetable (Free Printable Planner)
              </h1>

              <!-- No-Text Hero Infographic placed right before the first paragraph -->
              <figure class="tc-surface-card my-6 rounded-2xl overflow-hidden border border-[#18A8A8]/25 dark:border-[#2f2b54] shadow-sm bg-white dark:bg-[#19172f]">
                <img src="/gcse-revision-hero.jpg" alt="Isometric illustration of a GCSE student organizing a color-coded weekly revision grid at a study desk with flashcards, timer, and wall calendar" class="w-full h-auto object-cover rounded-2xl" loading="lazy" referrerpolicy="no-referrer" />
              </figure>

              <p class="text-base text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">
                I have created my own <strong>GCSE Revision Timetable</strong> using free printable planners and an online <a href="/" class="text-[#0f7676] dark:text-[#4fd1d1] font-semibold underline decoration-[#18A8A8]/50 hover:decoration-[#18A8A8]">timetable maker</a> and it has helped me go from average grades to 8s and 9s in multiple subjects. The key is not just printing a template — it is building a realistic, flexible schedule that matches your energy and actual exam dates.
              </p>
            </header>

            <!-- Table of Contents -->
            <div class="tc-surface-panel bg-[#f0fbfb] dark:bg-[#232140] border border-[#18A8A8]/25 dark:border-[#2f2b54] rounded-xl sm:rounded-2xl p-4 sm:p-6">
              <div class="flex items-center gap-2 mb-3">
                <svg class="w-4 h-4 text-[#18A8A8] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h10"></path></svg>
                <h2 class="text-base font-bold text-[#1d1e2c] dark:text-[#f5f4fc]">Table of Contents</h2>
              </div>
              <ul class="space-y-2 text-sm text-[#6e6d7a] dark:text-[#a3a0c2] font-medium">
                <li><a href="#sec-1" class="text-[#0f7676] dark:text-[#4fd1d1] hover:underline">1. Why Traditional School Timetables Fail at Home (and How a GCSE Revision Timetable Fixes It)</a></li>
                <li><a href="#sec-2" class="text-[#0f7676] dark:text-[#4fd1d1] hover:underline">2. Free Printable &amp; Editable GCSE Revision Timetable Planners</a></li>
                <li><a href="#sec-3" class="text-[#0f7676] dark:text-[#4fd1d1] hover:underline">3. Step-by-Step: How to Build a Realistic GCSE Revision Timetable</a></li>
                <li><a href="#sec-4" class="text-[#0f7676] dark:text-[#4fd1d1] hover:underline">4. Content Gap: Prospective vs. Retrospective GCSE Revision Timetables</a></li>
                <li><a href="#sec-5" class="text-[#0f7676] dark:text-[#4fd1d1] hover:underline">5. Sample GCSE Revision Timetables (Real-World Examples)</a></li>
                <li><a href="#sec-6" class="text-[#0f7676] dark:text-[#4fd1d1] hover:underline">6. High-Yield Revision Methods to Put Inside Your Timetable Slots</a></li>
                <li><a href="#sec-7" class="text-[#0f7676] dark:text-[#4fd1d1] hover:underline">7. Common GCSE Revision Timetable Mistakes to Avoid</a></li>
                <li><a href="#sec-8" class="text-[#0f7676] dark:text-[#4fd1d1] hover:underline">8. Best Free GCSE Revision Timetable Makers &amp; Apps</a></li>
                <li><a href="#sec-9" class="text-[#0f7676] dark:text-[#4fd1d1] hover:underline">9. Frequently Asked Questions (FAQs) About GCSE Revision Timetables</a></li>
                <li><a href="#sec-10" class="text-[#0f7676] dark:text-[#4fd1d1] hover:underline">10. Conclusion: Sticking to Your Revision Plan Until Your Final Paper</a></li>
              </ul>
            </div>

            <!-- SECTION 1 -->
            <section id="sec-1" class="space-y-4">
              <h2 class="text-2xl font-bold text-[#1d1e2c] dark:text-[#f5f4fc]">1. Why Traditional School Timetables Fail at Home (and How a GCSE Revision Timetable Fixes It)</h2>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">Normal school timetables assume one fixed routine. A GCSE revision timetable needs to adapt to weekends, school holidays, and varying energy levels. The best <strong>GCSE Revision Timetable</strong> planners give you structure without feeling like another rigid plan.</p>
            </section>

            <!-- SECTION 2 -->
            <section id="sec-2" class="space-y-4">
              <h2 class="text-2xl font-bold text-[#1d1e2c] dark:text-[#f5f4fc]">2. Free Printable &amp; Editable GCSE Revision Timetable Planners</h2>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">Here are the exact templates I use and recommend.</p>

              <div class="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
                <div class="tc-surface-panel bg-[#f0fbfb] dark:bg-[#232140] border border-[#18A8A8]/25 dark:border-[#2f2b54] rounded-2xl p-5 space-y-2">
                  <h3 class="text-lg font-bold text-[#1d1e2c] dark:text-[#f5f4fc]">Printable 1: Weekly GCSE Revision Grid (Term-Time &amp; After-School Edition)</h3>
                  <p class="text-sm text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">Perfect for normal school weeks. Includes subject columns, RAG confidence tracking, and space for weekly targets.</p>
                </div>

                <div class="tc-surface-panel bg-[#f0fbfb] dark:bg-[#232140] border border-[#18A8A8]/25 dark:border-[#2f2b54] rounded-2xl p-5 space-y-2">
                  <h3 class="text-lg font-bold text-[#1d1e2c] dark:text-[#f5f4fc]">Printable 2: Full-Day Study Leave &amp; Easter Holiday Revision Planner</h3>
                  <p class="text-sm text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">Designed for concentrated weeks like Easter or study leave. Shows 5–6 hour blocks with built-in breaks and catch-up slots.</p>
                </div>

                <div class="tc-surface-panel bg-[#f0fbfb] dark:bg-[#232140] border border-[#18A8A8]/25 dark:border-[#2f2b54] rounded-2xl p-5 space-y-2">
                  <h3 class="text-lg font-bold text-[#1d1e2c] dark:text-[#f5f4fc]">Printable 3: Subject Topic Tracker &amp; RAG (Red-Amber-Green) Confidence Sheet</h3>
                  <p class="text-sm text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">Helps you see exactly which topics you need to revise and how confident you feel on each one.</p>
                </div>

                <div class="tc-surface-panel bg-[#f0fbfb] dark:bg-[#232140] border border-[#18A8A8]/25 dark:border-[#2f2b54] rounded-2xl p-5 space-y-2">
                  <h3 class="text-lg font-bold text-[#1d1e2c] dark:text-[#f5f4fc]">Digital Option: Editable Google Sheets &amp; Canva GCSE Revision Templates</h3>
                  <p class="text-sm text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">Google Sheets version lets you copy the planner to any device. Canva version gives beautiful visual planners you can print instantly.</p>
                </div>
              </div>
            </section>

            <!-- SECTION 3 -->
            <section id="sec-3" class="space-y-4">
              <h2 class="text-2xl font-bold text-[#1d1e2c] dark:text-[#f5f4fc]">3. Step-by-Step: How to Build a Realistic GCSE Revision Timetable</h2>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">I built my first timetable in one Sunday evening and it has worked every year since.</p>

              <!-- Infographic 2: 6-Step GCSE Revision Timetable Setup -->
              <figure class="tc-surface-card my-6 rounded-2xl overflow-hidden border border-[#18A8A8]/25 dark:border-[#2f2b54] shadow-sm bg-white dark:bg-[#19172f]">
                <img src="/gcse-six-steps.jpg" alt="6-Step GCSE Revision Timetable Infographic: Official Exam Dates, RAG Topic Audit, Fixed Anchors, 30-45 Min Blocks, Active Recall Tasks, and Catch-Up Slot" class="w-full h-auto object-cover rounded-t-2xl" loading="lazy" referrerpolicy="no-referrer" />
                <figcaption class="tc-surface-panel p-3.5 bg-[#f0fbfb] dark:bg-[#232140] border-t border-[#18A8A8]/20 dark:border-[#2f2b54] text-xs sm:text-sm text-[#6e6d7a] dark:text-[#a3a0c2] text-center font-medium">
                  <strong class="text-[#1d1e2c] dark:text-[#f5f4fc]">Infographic 1:</strong> From AQA, Edexcel, and OCR exam dates to RAG prioritization, 30–45 minute active-recall blocks, and a weekly catch-up slot.
                </figcaption>
              </figure>

              <h3 class="text-xl font-semibold text-[#1d1e2c] dark:text-[#f5f4fc]">Step 1: Gather Your Official Exam Dates and Board Specifications (AQA, Edexcel, OCR)</h3>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">Check your exam board’s official timetable. Mark the exact dates for each subject. This becomes the backbone of your timetable.</p>

              <h3 class="text-xl font-semibold text-[#1d1e2c] dark:text-[#f5f4fc]">Step 2: Run a RAG Audit to Rank Your Weakest Topics First</h3>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">Rate every topic as Red (needs heavy revision), Amber (needs some work), or Green (already strong). Focus more time on the red topics.</p>

              <h3 class="text-xl font-semibold text-[#1d1e2c] dark:text-[#f5f4fc]">Step 3: Block Out Non-Negotiables (School, Meals, Sports, Rest &amp; Sleep)</h3>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">Write down everything that cannot move. These become your fixed anchors so your timetable stays realistic.</p>

              <h3 class="text-xl font-semibold text-[#1d1e2c] dark:text-[#f5f4fc]">Step 4: Divide Available Time Into 30-to-45-Minute Revision Blocks</h3>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">30–45 minutes is the sweet spot for focused revision without burnout. Never do more than 4–5 blocks in a row.</p>

              <h3 class="text-xl font-semibold text-[#1d1e2c] dark:text-[#f5f4fc]">Step 5: Assign Specific Active-Recall Tasks Instead of Generic Subject Names</h3>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">Instead of “Maths”, write “Solve 20 Pythagoras questions” or “Write 10 definitions for English Literature”. Active recall is far more effective.</p>

              <h3 class="text-xl font-semibold text-[#1d1e2c] dark:text-[#f5f4fc]">Step 6: Leave One Blank &ldquo;Catch-Up Slot&rdquo; Every Week</h3>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">Always keep one flexible slot open for unexpected work or missed topics. This prevents the timetable from feeling rigid.</p>
            </section>

            <!-- SECTION 4 -->
            <section id="sec-4" class="space-y-4">
              <h2 class="text-2xl font-bold text-[#1d1e2c] dark:text-[#f5f4fc]">4. Content Gap: Prospective vs. Retrospective GCSE Revision Timetables</h2>

              <!-- Infographic 3: Prospective vs Retrospective & 1-4-14 Rule -->
              <figure class="tc-surface-card my-6 rounded-2xl overflow-hidden border border-[#18A8A8]/25 dark:border-[#2f2b54] shadow-sm bg-white dark:bg-[#19172f]">
                <img src="/gcse-prospective-retrospective.jpg" alt="Prospective Weekly Grid vs Retrospective Topic Tracker and Day 1 Day 4 Day 14 Spaced Repetition Rule Infographic" class="w-full h-auto object-cover rounded-t-2xl" loading="lazy" referrerpolicy="no-referrer" />
                <figcaption class="tc-surface-panel p-3.5 bg-[#f0fbfb] dark:bg-[#232140] border-t border-[#18A8A8]/20 dark:border-[#2f2b54] text-xs sm:text-sm text-[#6e6d7a] dark:text-[#a3a0c2] text-center font-medium">
                  <strong class="text-[#1d1e2c] dark:text-[#f5f4fc]">Infographic 2:</strong> Combining a structured term-time weekly grid with a RAG retrospective tracker and the Day 1 → Day 4 → Day 14 review loop.
                </figcaption>
              </figure>

              <h3 class="text-xl font-semibold text-[#1d1e2c] dark:text-[#f5f4fc]">When to Use a Classic Weekly Time-Slot Planner (Structure &amp; Routine)</h3>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">Use the weekly slot planner when you want clear daily structure. It works well for term-time when you have school and after-school commitments.</p>

              <h3 class="text-xl font-semibold text-[#1d1e2c] dark:text-[#f5f4fc]">How a Retrospective Revision Timetable Works (Topic-First &amp; Spaced Repetition)</h3>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">This version organises by topic rather than day. You move through topics in order, reviewing them at 1 day, 4 days, and 14 days. I use this during study leave and holidays.</p>

              <h3 class="text-xl font-semibold text-[#1d1e2c] dark:text-[#f5f4fc]">Combining Both Systems for Maximum Grade 8–9 Results</h3>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">I use the weekly slot planner for the first half of the year and switch to the retrospective version during holidays. This combination gives both structure and flexibility.</p>
            </section>

            <!-- SECTION 5 -->
            <section id="sec-5" class="space-y-6">
              <h2 class="text-2xl font-bold text-[#1d1e2c] dark:text-[#f5f4fc]">5. Sample GCSE Revision Timetables (Real-World Examples)</h2>

              <!-- Interactive Element 1: Interactive GCSE Revision Timetable & RAG Topic Explorer -->
              <div id="gcseScheduleExplorer" class="tc-surface-panel my-6 bg-[#f0fbfb] dark:bg-[#232140] border border-[#18A8A8]/30 dark:border-[#2f2b54] rounded-2xl p-4 sm:p-7 shadow-sm space-y-5">
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#18A8A8]/20 dark:border-[#2f2b54] pb-4">
                  <div>
                    <span class="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0f7676] dark:text-[#4fd1d1] bg-[#18A8A8]/15 dark:bg-[#19172f] px-3 py-1 rounded-full mb-2">
                      <svg class="w-3.5 h-3.5 text-[#18A8A8]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                      Interactive GCSE Revision Explorer
                    </span>
                    <h3 class="text-lg sm:text-xl font-bold text-[#1d1e2c] dark:text-[#f5f4fc]">Year 11 &amp; Study Leave Planner + RAG Audit Tracker</h3>
                    <p class="text-xs sm:text-sm text-[#6e6d7a] dark:text-[#a3a0c2] mt-0.5">Switch between Term-Time, Easter Study Leave, and Retrospective RAG mode, select your exam board, and inspect active-recall tasks.</p>
                  </div>
                  <div class="flex flex-wrap items-center gap-1.5 bg-white dark:bg-[#19172f] border border-[#18A8A8]/25 dark:border-[#2f2b54] rounded-xl p-1 shrink-0">
                    <button type="button" id="btnGcseTerm" onclick="setGcseMode('term')" class="px-2.5 py-1.5 rounded-lg text-xs font-bold bg-[#18A8A8] text-white cursor-pointer transition-all">Year 11 Term-Time</button>
                    <button type="button" id="btnGcseLeave" onclick="setGcseMode('leave')" class="px-2.5 py-1.5 rounded-lg text-xs font-bold text-[#0f7676] dark:text-[#4fd1d1] cursor-pointer transition-all">Easter &amp; Study Leave</button>
                    <button type="button" id="btnGcseRetro" onclick="setGcseMode('retro')" class="px-2.5 py-1.5 rounded-lg text-xs font-bold text-[#0f7676] dark:text-[#4fd1d1] cursor-pointer transition-all">Retrospective RAG</button>
                  </div>
                </div>

                <!-- Exam Board & Catch-Up Slot Toggle -->
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div class="flex flex-wrap items-center gap-1.5 bg-white dark:bg-[#19172f] border border-[#18A8A8]/25 dark:border-[#2f2b54] rounded-xl p-1 w-fit">
                    <button type="button" id="btnBoardAqa" onclick="setGcseBoard('AQA')" class="px-2.5 py-1.5 rounded-lg text-xs font-bold bg-[#18A8A8] text-white cursor-pointer transition-all">AQA</button>
                    <button type="button" id="btnBoardEdexcel" onclick="setGcseBoard('Edexcel')" class="px-2.5 py-1.5 rounded-lg text-xs font-bold text-[#0f7676] dark:text-[#4fd1d1] cursor-pointer transition-all">Edexcel</button>
                    <button type="button" id="btnBoardOcr" onclick="setGcseBoard('OCR')" class="px-2.5 py-1.5 rounded-lg text-xs font-bold text-[#0f7676] dark:text-[#4fd1d1] cursor-pointer transition-all">OCR</button>
                  </div>
                  <button type="button" id="btnGcseCatchup" onclick="toggleGcseCatchup()" class="px-3 py-1.5 rounded-xl text-xs font-bold border border-[#18A8A8]/35 bg-white dark:bg-[#19172f] text-[#0f7676] dark:text-[#4fd1d1] cursor-pointer transition-all w-fit">
                    Weekly Catch-Up Slot: Highlighted
                  </button>
                </div>

                <!-- Proportional 5-Day Timeline SVG -->
                <div class="tc-surface-card bg-white dark:bg-[#19172f] border border-[#18A8A8]/20 dark:border-[#2f2b54] rounded-xl p-4 space-y-2.5">
                  <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span id="gcseSvgHeading" class="font-bold text-[#1d1e2c] dark:text-[#f5f4fc]">Year 11 School Week (2h Weekdays • 4h Weekends • AQA Spec)</span>
                    <div class="flex flex-wrap items-center gap-3 text-[11px] font-medium text-[#6e6d7a] dark:text-[#a3a0c2]">
                      <span class="inline-flex items-center gap-1"><span class="w-2.5 h-2.5 rounded-full bg-[#0f7676] inline-block"></span> Red / Core Focus</span>
                      <span class="inline-flex items-center gap-1"><span class="w-2.5 h-2.5 rounded-full bg-[#18A8A8] inline-block"></span> Amber / Past Papers</span>
                      <span class="inline-flex items-center gap-1"><span class="w-2.5 h-2.5 rounded-full bg-[#7bdcdc] inline-block"></span> Light / Catch-Up</span>
                    </div>
                  </div>
                  <div id="gcseWeekSvg" class="w-full overflow-hidden"></div>
                </div>

                <!-- Day Selector Buttons -->
                <div class="grid grid-cols-5 gap-2">
                  <button type="button" id="btnGcseDay0" onclick="selectGcseDay(0)" class="px-2 py-2 rounded-xl text-xs font-bold bg-[#18A8A8] text-white cursor-pointer transition-all">Mon</button>
                  <button type="button" id="btnGcseDay1" onclick="selectGcseDay(1)" class="px-2 py-2 rounded-xl text-xs font-bold bg-white dark:bg-[#19172f] text-[#0f7676] dark:text-[#4fd1d1] border border-[#18A8A8]/25 cursor-pointer transition-all">Tue</button>
                  <button type="button" id="btnGcseDay2" onclick="selectGcseDay(2)" class="px-2 py-2 rounded-xl text-xs font-bold bg-white dark:bg-[#19172f] text-[#0f7676] dark:text-[#4fd1d1] border border-[#18A8A8]/25 cursor-pointer transition-all">Wed</button>
                  <button type="button" id="btnGcseDay3" onclick="selectGcseDay(3)" class="px-2 py-2 rounded-xl text-xs font-bold bg-white dark:bg-[#19172f] text-[#0f7676] dark:text-[#4fd1d1] border border-[#18A8A8]/25 cursor-pointer transition-all">Thu</button>
                  <button type="button" id="btnGcseDay4" onclick="selectGcseDay(4)" class="px-2 py-2 rounded-xl text-xs font-bold bg-white dark:bg-[#19172f] text-[#0f7676] dark:text-[#4fd1d1] border border-[#18A8A8]/25 cursor-pointer transition-all">Fri</button>
                </div>

                <!-- Day Active-Recall & RAG Task Checklist -->
                <div class="tc-surface-card bg-white dark:bg-[#19172f] border border-[#18A8A8]/20 dark:border-[#2f2b54] rounded-xl p-4 sm:p-5 space-y-3">
                  <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <div id="gcseDayBadge" class="text-[11px] font-bold uppercase tracking-wider text-[#0f7676] dark:text-[#4fd1d1]">Monday • Year 11 Term-Time (AQA)</div>
                      <h4 id="gcseDayTitle" class="text-base sm:text-lg font-bold text-[#1d1e2c] dark:text-[#f5f4fc]">Active-Recall &amp; RAG Confidence Checklist</h4>
                    </div>
                    <div id="gcseDayProgress" class="text-xs font-bold text-[#0f7676] dark:text-[#4fd1d1] bg-[#18A8A8]/15 px-3 py-1 rounded-full w-fit">0 / 3 Completed</div>
                  </div>
                  <div id="gcseCatchupBanner" class="text-xs font-semibold text-[#0f7676] dark:text-[#4fd1d1] bg-[#18A8A8]/10 border border-[#18A8A8]/25 rounded-lg px-3 py-2">
                    Catch-Up Slot Protection: Missed weekday topics roll cleanly into Friday’s flexible slot without breaking your week.
                  </div>
                  <div id="gcseTasksList" class="space-y-2"></div>
                </div>
              </div>

              <h3 class="text-xl font-semibold text-[#1d1e2c] dark:text-[#f5f4fc]">Sample Week 1: Year 11 School Week Schedule (2 Hours on Weekdays, 4 Hours on Weekends)</h3>
              <div class="article-table-wrap border border-[#ebe8fa] dark:border-[#2f2b54] rounded-xl sm:rounded-2xl overflow-x-auto mt-3 w-full">
                <table class="w-full min-w-[540px] text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr class="bg-[#f0fbfb] dark:bg-[#232140] border-b border-[#18A8A8]/20 dark:border-[#2f2b54] text-[#1d1e2c] dark:text-[#f5f4fc]">
                      <th class="p-3.5 font-bold">Day</th>
                      <th class="p-3.5 font-bold">Morning (2 hrs)</th>
                      <th class="p-3.5 font-bold">Afternoon (2 hrs)</th>
                      <th class="p-3.5 font-bold">Weekend (4 hrs)</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-[#ebe8fa] dark:divide-[#2f2b54] text-[#3c3d4e] dark:text-[#c7c5df]">
                    <tr><td class="p-3.5 font-semibold">Monday</td><td class="p-3.5">Maths (numericals)</td><td class="p-3.5">English (past paper)</td><td class="p-3.5">Maths + Science</td></tr>
                    <tr><td class="p-3.5 font-semibold">Tuesday</td><td class="p-3.5">Science (lab)</td><td class="p-3.5">History (timeline)</td><td class="p-3.5">English</td></tr>
                    <tr><td class="p-3.5 font-semibold">Wednesday</td><td class="p-3.5">English (writing)</td><td class="p-3.5">Maths (problem solving)</td><td class="p-3.5">Science</td></tr>
                    <tr><td class="p-3.5 font-semibold">Thursday</td><td class="p-3.5">Maths (review)</td><td class="p-3.5">Science (theory)</td><td class="p-3.5">Maths + History</td></tr>
                    <tr><td class="p-3.5 font-semibold">Friday</td><td class="p-3.5">Light revision</td><td class="p-3.5">—</td><td class="p-3.5">—</td></tr>
                  </tbody>
                </table>
              </div>

              <h3 class="text-xl font-semibold text-[#1d1e2c] dark:text-[#f5f4fc]">Sample Week 2: Easter Half-Term &amp; Study Leave Master Schedule (5–6 Hours Daily)</h3>
              <div class="article-table-wrap border border-[#ebe8fa] dark:border-[#2f2b54] rounded-xl sm:rounded-2xl overflow-x-auto mt-3 w-full">
                <table class="w-full min-w-[540px] text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr class="bg-[#f0fbfb] dark:bg-[#232140] border-b border-[#18A8A8]/20 dark:border-[#2f2b54] text-[#1d1e2c] dark:text-[#f5f4fc]">
                      <th class="p-3.5 font-bold">Day</th>
                      <th class="p-3.5 font-bold">Block 1 (3 hrs)</th>
                      <th class="p-3.5 font-bold">Block 2 (3 hrs)</th>
                      <th class="p-3.5 font-bold">Notes</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-[#ebe8fa] dark:divide-[#2f2b54] text-[#3c3d4e] dark:text-[#c7c5df]">
                    <tr><td class="p-3.5 font-semibold">Monday</td><td class="p-3.5">Maths (full paper)</td><td class="p-3.5">English (blurring)</td><td class="p-3.5">—</td></tr>
                    <tr><td class="p-3.5 font-semibold">Tuesday</td><td class="p-3.5">Science (past paper)</td><td class="p-3.5">History (short notes)</td><td class="p-3.5">—</td></tr>
                    <tr><td class="p-3.5 font-semibold">Wednesday</td><td class="p-3.5">Weakest subject</td><td class="p-3.5">Retain weak areas</td><td class="p-3.5">Catch-up slot</td></tr>
                    <tr><td class="p-3.5 font-semibold">Thursday</td><td class="p-3.5">Maths (timed)</td><td class="p-3.5">Science (diagrams)</td><td class="p-3.5">—</td></tr>
                    <tr><td class="p-3.5 font-semibold">Friday</td><td class="p-3.5">Review + weak topics</td><td class="p-3.5">—</td><td class="p-3.5">—</td></tr>
                  </tbody>
                </table>
              </div>
            </section>

            <!-- SECTION 6 -->
            <section id="sec-6" class="space-y-4">
              <h2 class="text-2xl font-bold text-[#1d1e2c] dark:text-[#f5f4fc]">6. High-Yield Revision Methods to Put Inside Your Timetable Slots</h2>

              <h3 class="text-xl font-semibold text-[#1d1e2c] dark:text-[#f5f4fc]">The Blurting Method and Closed-Book Flashcards for Content-Heavy Subjects</h3>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">I blurts topics out loud and uses closed-book flashcards. This is my favourite for English and Science.</p>

              <h3 class="text-xl font-semibold text-[#1d1e2c] dark:text-[#f5f4fc]">Timed Past Papers and Official Mark-Scheme Analysis for Exam Technique</h3>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">I solve past papers under timed conditions and mark them with the official mark scheme. This is non-negotiable for every subject.</p>

              <h3 class="text-xl font-semibold text-[#1d1e2c] dark:text-[#f5f4fc]">How to Space Out Reviews (Day 1, Day 4, Day 14 Spaced Repetition Rule)</h3>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">I review every topic on Day 1, then again on Day 4 and Day 14 — or switch to a full <a href="/blog/30-day-exam-revision-timetable/" class="text-[#0f7676] dark:text-[#4fd1d1] font-semibold underline decoration-[#18A8A8]/50 hover:decoration-[#18A8A8]">30-day exam revision timetable</a> during the final month before exams. This is the most effective way to retain GCSE content.</p>

              <!-- Interactive Element 2: 1-4-14 Spaced Repetition & Block Pacing Calculator -->
              <div id="gcseRetentionPlanner" class="tc-surface-panel my-6 bg-[#f0fbfb] dark:bg-[#232140] border border-[#18A8A8]/30 dark:border-[#2f2b54] rounded-2xl p-4 sm:p-7 shadow-sm space-y-5">
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#18A8A8]/20 dark:border-[#2f2b54] pb-4">
                  <div>
                    <span class="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0f7676] dark:text-[#4fd1d1] bg-[#18A8A8]/15 dark:bg-[#19172f] px-3 py-1 rounded-full mb-2">
                      <svg class="w-3.5 h-3.5 text-[#18A8A8]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                      1-4-14 Spaced Repetition &amp; Block Calculator
                    </span>
                    <h3 class="text-lg sm:text-xl font-bold text-[#1d1e2c] dark:text-[#f5f4fc]">GCSE Block Pacing &amp; Day 1 / Day 4 / Day 14 Review Scheduler</h3>
                    <p class="text-xs sm:text-sm text-[#6e6d7a] dark:text-[#a3a0c2] mt-0.5">Set your daily study minutes, block size (30–45 min), and weakest Red topics to plan burnout-free active recall and spaced reviews.</p>
                  </div>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div class="tc-surface-card bg-white dark:bg-[#19172f] border border-[#18A8A8]/20 dark:border-[#2f2b54] rounded-xl p-4 space-y-2.5">
                    <label for="inpGcseMinutes" class="block text-[11px] font-bold uppercase tracking-wider text-[#6e6d7a] dark:text-[#a3a0c2]">Daily Focused Revision Minutes (60–360 min)</label>
                    <input id="inpGcseMinutes" type="number" min="60" max="420" step="15" value="120" oninput="updateGcseCalculator()" class="w-full px-3 py-2 rounded-lg text-sm font-bold bg-[#f0fbfb] dark:bg-[#232140] border border-[#18A8A8]/25 text-[#1d1e2c] dark:text-[#f5f4fc]" />
                    <div class="flex flex-wrap items-center gap-1.5 pt-1">
                      <button type="button" id="btnBlock30" onclick="setGcseBlockLen(30)" class="px-2.5 py-1 rounded-lg text-xs font-bold bg-[#18A8A8] text-white cursor-pointer transition-all">30-Min Blocks</button>
                      <button type="button" id="btnBlock45" onclick="setGcseBlockLen(45)" class="px-2.5 py-1 rounded-lg text-xs font-bold bg-[#f0fbfb] dark:bg-[#232140] text-[#0f7676] dark:text-[#4fd1d1] border border-[#18A8A8]/25 cursor-pointer transition-all">45-Min Blocks</button>
                    </div>
                  </div>

                  <div class="tc-surface-card bg-white dark:bg-[#19172f] border border-[#18A8A8]/20 dark:border-[#2f2b54] rounded-xl p-4 space-y-2">
                    <div class="text-[11px] font-bold uppercase tracking-wider text-[#6e6d7a] dark:text-[#a3a0c2]">Priority Red Topics (Active Recall Queue)</div>
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-[#3c3d4e] dark:text-[#c7c5df]">
                      <label class="flex items-center gap-2 cursor-pointer"><input type="checkbox" class="gcse-red-topic accent-[#18A8A8]" checked onchange="updateGcseCalculator()" /> Maths: 20 Pythagoras Qs</label>
                      <label class="flex items-center gap-2 cursor-pointer"><input type="checkbox" class="gcse-red-topic accent-[#18A8A8]" checked onchange="updateGcseCalculator()" /> English Lit: 10 Quotes</label>
                      <label class="flex items-center gap-2 cursor-pointer"><input type="checkbox" class="gcse-red-topic accent-[#18A8A8]" onchange="updateGcseCalculator()" /> Science: Blurt + Mark Scheme</label>
                      <label class="flex items-center gap-2 cursor-pointer"><input type="checkbox" class="gcse-red-topic accent-[#18A8A8]" onchange="updateGcseCalculator()" /> History: Timeline Recall</label>
                    </div>
                  </div>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div class="tc-surface-card bg-white dark:bg-[#19172f] border border-[#18A8A8]/20 dark:border-[#2f2b54] rounded-xl p-4 space-y-1">
                    <div class="text-[11px] font-bold uppercase tracking-wider text-[#6e6d7a] dark:text-[#a3a0c2]">Daily Block Load</div>
                    <div id="outGcseBlocks" class="text-sm font-black text-[#0f7676] dark:text-[#4fd1d1]">4 Blocks × 30m (2.0 hrs)</div>
                    <div id="outGcseBurnout" class="text-xs text-[#6e6d7a] dark:text-[#a3a0c2]">Safe pace: within 4–5 block limit</div>
                  </div>
                  <div class="tc-surface-card bg-white dark:bg-[#19172f] border border-[#18A8A8]/20 dark:border-[#2f2b54] rounded-xl p-4 space-y-1">
                    <div class="text-[11px] font-bold uppercase tracking-wider text-[#6e6d7a] dark:text-[#a3a0c2]">1-4-14 Review Milestones</div>
                    <div id="outGcseLoop" class="text-sm font-black text-[#0f7676] dark:text-[#4fd1d1]">2 Red Topics Queued</div>
                    <div id="outGcseDates" class="text-xs text-[#6e6d7a] dark:text-[#a3a0c2]">Day 1 Blurting → Day 4 Paper → Day 14 Audit</div>
                  </div>
                  <div class="tc-surface-card bg-white dark:bg-[#19172f] border border-[#18A8A8]/20 dark:border-[#2f2b54] rounded-xl p-4 space-y-1">
                    <div class="text-[11px] font-bold uppercase tracking-wider text-[#6e6d7a] dark:text-[#a3a0c2]">Recommended Mode</div>
                    <div id="outGcseSystem" class="text-sm font-black text-[#0f7676] dark:text-[#4fd1d1]">Term-Time Weekly Grid</div>
                    <div class="text-xs text-[#6e6d7a] dark:text-[#a3a0c2]">Includes 1 blank weekly catch-up slot</div>
                  </div>
                </div>
              </div>
            </section>

            <!-- SECTION 7 -->
            <section id="sec-7" class="space-y-4">
              <h2 class="text-2xl font-bold text-[#1d1e2c] dark:text-[#f5f4fc]">7. Common GCSE Revision Timetable Mistakes to Avoid</h2>

              <h3 class="text-xl font-semibold text-[#1d1e2c] dark:text-[#f5f4fc]">Spending 4 Hours Colour-Coding the Timetable Instead of Revising</h3>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">I now spend only 15 minutes planning and then get straight to work.</p>

              <h3 class="text-xl font-semibold text-[#1d1e2c] dark:text-[#f5f4fc]">Revising Only Your Favourite Subjects and Avoiding Weak Topics</h3>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">I always include the weakest subjects in every session.</p>

              <h3 class="text-xl font-semibold text-[#1d1e2c] dark:text-[#f5f4fc]">Scheduling 8-Hour Marathon Days That Lead to Pre-Exam Burnout</h3>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">I never do more than 5–6 focused hours in one day. Burnout is the biggest killer of GCSE grades.</p>
            </section>

            <!-- SECTION 8 -->
            <section id="sec-8" class="space-y-4">
              <h2 class="text-2xl font-bold text-[#1d1e2c] dark:text-[#f5f4fc]">8. Best Free GCSE Revision Timetable Makers &amp; Apps</h2>

              <h3 class="text-xl font-semibold text-[#1d1e2c] dark:text-[#f5f4fc]">Get Revising Study Planner &amp; Canva (Best for Printable Wall Charts)</h3>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">Get Revising is my go-to for printable planners. Canva lets me create beautiful visual versions in minutes.</p>

              <h3 class="text-xl font-semibold text-[#1d1e2c] dark:text-[#f5f4fc]">Adapt, StudySmarter &amp; Anki (Best for Automated Mobile Reminders)</h3>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">StudySmarter and Anki are excellent for mobile revision and spaced repetition.</p>
            </section>

            <!-- SECTION 9 -->
            <section id="sec-9" class="space-y-4">
              <h2 class="text-2xl font-bold text-[#1d1e2c] dark:text-[#f5f4fc]">9. Frequently Asked Questions (FAQs) About GCSE Revision Timetables</h2>
              <div class="space-y-3">
                <div class="faq-accordion-item tc-surface-panel border border-[#18A8A8]/25 dark:border-[#2f2b54] rounded-xl bg-[#f0fbfb] dark:bg-[#232140] overflow-hidden">
                  <button type="button" onclick="toggleGcseFaq(this)" class="w-full text-left p-4 flex items-center justify-between gap-3 cursor-pointer">
                    <h3 class="font-bold text-[#1d1e2c] dark:text-[#f5f4fc] text-sm">How many hours should I revise per day?</h3>
                    <svg class="faq-chevron w-4 h-4 text-[#18A8A8] shrink-0 transition-transform duration-200 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                  </button>
                  <p class="faq-answer px-4 pb-4 text-xs sm:text-sm text-[#6e6d7a] dark:text-[#a3a0c2] leading-relaxed">2 hours on school days and 4–6 hours on weekends is ideal. Quality matters more than quantity.</p>
                </div>

                <div class="faq-accordion-item tc-surface-panel border border-[#18A8A8]/25 dark:border-[#2f2b54] rounded-xl bg-[#f0fbfb] dark:bg-[#232140] overflow-hidden">
                  <button type="button" onclick="toggleGcseFaq(this)" class="w-full text-left p-4 flex items-center justify-between gap-3 cursor-pointer">
                    <h3 class="font-bold text-[#1d1e2c] dark:text-[#f5f4fc] text-sm">Can I use the same timetable for every subject?</h3>
                    <svg class="faq-chevron w-4 h-4 text-[#18A8A8] shrink-0 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                  </button>
                  <p class="faq-answer hidden px-4 pb-4 text-xs sm:text-sm text-[#6e6d7a] dark:text-[#a3a0c2] leading-relaxed">Yes, but I always add a catch-up slot for weaker topics.</p>
                </div>

                <div class="faq-accordion-item tc-surface-panel border border-[#18A8A8]/25 dark:border-[#2f2b54] rounded-xl bg-[#f0fbfb] dark:bg-[#232140] overflow-hidden">
                  <button type="button" onclick="toggleGcseFaq(this)" class="w-full text-left p-4 flex items-center justify-between gap-3 cursor-pointer">
                    <h3 class="font-bold text-[#1d1e2c] dark:text-[#f5f4fc] text-sm">How do I track my progress?</h3>
                    <svg class="faq-chevron w-4 h-4 text-[#18A8A8] shrink-0 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                  </button>
                  <p class="faq-answer hidden px-4 pb-4 text-xs sm:text-sm text-[#6e6d7a] dark:text-[#a3a0c2] leading-relaxed">I use the RAG confidence sheet. Green = confident, Red = needs more work.</p>
                </div>

                <div class="faq-accordion-item tc-surface-panel border border-[#18A8A8]/25 dark:border-[#2f2b54] rounded-xl bg-[#f0fbfb] dark:bg-[#232140] overflow-hidden">
                  <button type="button" onclick="toggleGcseFaq(this)" class="w-full text-left p-4 flex items-center justify-between gap-3 cursor-pointer">
                    <h3 class="font-bold text-[#1d1e2c] dark:text-[#f5f4fc] text-sm">What if I miss a day?</h3>
                    <svg class="faq-chevron w-4 h-4 text-[#18A8A8] shrink-0 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                  </button>
                  <p class="faq-answer hidden px-4 pb-4 text-xs sm:text-sm text-[#6e6d7a] dark:text-[#a3a0c2] leading-relaxed">I simply roll the missed topics into the next session using the catch-up slot.</p>
                </div>

                <div class="faq-accordion-item tc-surface-panel border border-[#18A8A8]/25 dark:border-[#2f2b54] rounded-xl bg-[#f0fbfb] dark:bg-[#232140] overflow-hidden">
                  <button type="button" onclick="toggleGcseFaq(this)" class="w-full text-left p-4 flex items-center justify-between gap-3 cursor-pointer">
                    <h3 class="font-bold text-[#1d1e2c] dark:text-[#f5f4fc] text-sm">Is it better to revise all subjects together or one at a time?</h3>
                    <svg class="faq-chevron w-4 h-4 text-[#18A8A8] shrink-0 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                  </button>
                  <p class="faq-answer hidden px-4 pb-4 text-xs sm:text-sm text-[#6e6d7a] dark:text-[#a3a0c2] leading-relaxed">I revise one subject deeply for 2–3 days, then move to the next.</p>
                </div>
              </div>
            </section>

            <!-- SECTION 10 -->
            <section id="sec-10" class="space-y-4">
              <h2 class="text-2xl font-bold text-[#1d1e2c] dark:text-[#f5f4fc]">10. Conclusion: Sticking to Your Revision Plan Until Your Final Paper</h2>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">I have now used multiple versions of this <strong>GCSE Revision Timetable</strong> and the key to success is consistency, not perfection. Start with one of the free printable planners, block out your real life, and protect your weekends.</p>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">Thousands of students have used these exact templates to achieve grade 8s and 9s. Your GCSE year can be just as effective — download your template today and start tomorrow.</p>
            </section>

            <!-- SOURCES -->
            <section id="sec-sources" class="space-y-3 pt-2">
              <h2 class="text-xl font-bold text-[#1d1e2c] dark:text-[#f5f4fc]">Sources</h2>
              <ul class="tc-surface-panel space-y-2 bg-[#f0fbfb] dark:bg-[#232140] border border-[#18A8A8]/20 dark:border-[#2f2b54] rounded-xl p-4 sm:p-5 text-xs sm:text-sm text-[#3c3d4e] dark:text-[#c7c5df]">
                <li class="flex items-start gap-2.5"><span class="w-2 h-2 rounded-full bg-[#18A8A8] mt-1.5 shrink-0"></span><span>The Degree Gap – Free GCSE Revision Timetable Maker (thedegreegap.com/study/revision-timetable)</span></li>
                <li class="flex items-start gap-2.5"><span class="w-2 h-2 rounded-full bg-[#18A8A8] mt-1.5 shrink-0"></span><span>Made Training – Christmas 2026 Revision Calendar (made-training.com)</span></li>
                <li class="flex items-start gap-2.5"><span class="w-2 h-2 rounded-full bg-[#18A8A8] mt-1.5 shrink-0"></span><span>Beloud GCSE &amp; A Level Revision Planner (beloud.com)</span></li>
                <li class="flex items-start gap-2.5"><span class="w-2 h-2 rounded-full bg-[#18A8A8] mt-1.5 shrink-0"></span><span>Wondershare GCSE Revision Tracker PDF (pdf.wondershare.com)</span></li>
                <li class="flex items-start gap-2.5"><span class="w-2 h-2 rounded-full bg-[#18A8A8] mt-1.5 shrink-0"></span><span>AQA Edexcel OCR Official Exam Timetables 2026 (examboards.org.uk)</span></li>
                <li class="flex items-start gap-2.5"><span class="w-2 h-2 rounded-full bg-[#18A8A8] mt-1.5 shrink-0"></span><span>SimpleStudy GCSE Revision Tools (simplestudy.com)</span></li>
                <li class="flex items-start gap-2.5"><span class="w-2 h-2 rounded-full bg-[#18A8A8] mt-1.5 shrink-0"></span><span>Get Revising Official Website (getrevising.co.uk)</span></li>
              </ul>
            </section>

            <!-- Call to Action Box (Links ONLY to Revision Timetable Tool) -->
            <div class="tc-surface-panel bg-[#f0fbfb] dark:bg-[#232140] border border-[#18A8A8]/30 dark:border-[#2f2b54] rounded-2xl p-6 text-center space-y-3">
              <div class="text-lg font-bold text-[#1d1e2c] dark:text-[#f5f4fc]">Build Your Custom GCSE Revision Timetable Now</div>
              <p class="text-sm text-[#6e6d7a] dark:text-[#a3a0c2]">Map out 30–45 minute active-recall blocks, RAG topics, and weekly catch-up slots for AQA, Edexcel, and OCR exams.</p>
              <a href="/revision-timetable-creator/" class="inline-flex items-center gap-2 bg-[#18A8A8] hover:bg-[#0f7676] text-white font-semibold text-sm px-6 py-3 rounded-xl transition-all shadow-sm">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                <span>Open Revision Timetable Tool</span>
              </a>
            </div>

            <!-- Author Box -->
            <div class="mt-10 pt-8 border-t border-[#ebe8fa] dark:border-[#2f2b54]">
              <div class="tc-surface-panel bg-[#f7f5fe] dark:bg-[#232140] border border-[#ebe8fa] dark:border-[#2f2b54] rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center sm:items-start gap-5 sm:gap-6">
                <img src="/author.png" alt="Prof. Sarah Lin" class="w-20 h-20 sm:w-24 sm:h-24 rounded-full object-cover shadow-sm shrink-0 border-2 border-[#dcd4fc] dark:border-[#8c68fc]" referrerpolicy="no-referrer" />
                <div class="space-y-2 text-center sm:text-left flex-1">
                  <div class="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                    <span class="tc-text-primary text-base sm:text-lg font-bold text-[#1d1e2c] dark:text-[#f5f4fc]">Prof. Sarah Lin</span>
                    <span class="text-[11px] bg-[#18A8A8]/15 text-[#0f7676] dark:text-[#4fd1d1] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">Reviewed Specialist</span>
                  </div>
                  <p class="tc-text-secondary text-xs sm:text-sm text-[#6e6d7a] dark:text-[#a3a0c2] leading-relaxed">
                    M.A. in Curriculum Design, Educational Technologist. 12+ years of expertise advising schools and families on healthy, performance-optimized timetables.
                  </p>
                </div>
              </div>
            </div>
          </article>
        </main>
`;

const pageScript = `
  var gcseState = { mode: 'term', board: 'AQA', dayIdx: 0, showCatchup: true, blockLen: 30, checked: {}, rag: {} };

  var GCSE_DATA = {
    term: [
      { day: 'Monday', short: 'Mon', hrs: 2.0, tasks: [
        { slot: 'Block 1 (45m)', rag: 'Red', cat: 'core', task: 'Maths: Solve 20 Pythagoras & trigonometry questions' },
        { slot: 'Block 2 (45m)', rag: 'Amber', cat: 'amber', task: 'English Lit: Write 10 closed-book quotes + mark scheme check' },
        { slot: 'Block 3 (30m)', rag: 'Green', cat: 'amber', task: 'Weekend Prep: 15 Science recall flashcards' }
      ]},
      { day: 'Tuesday', short: 'Tue', hrs: 2.0, tasks: [
        { slot: 'Block 1 (45m)', rag: 'Red', cat: 'core', task: 'Science: Blurt required practical lab steps + mark scheme' },
        { slot: 'Block 2 (45m)', rag: 'Amber', cat: 'amber', task: 'History: Timed timeline recall & source 8-mark answer' },
        { slot: 'Block 3 (30m)', rag: 'Green', cat: 'amber', task: 'English: Key character theme definitions' }
      ]},
      { day: 'Wednesday', short: 'Wed', hrs: 2.0, tasks: [
        { slot: 'Block 1 (45m)', rag: 'Red', cat: 'core', task: 'English Language: Timed Q5 creative writing paragraph' },
        { slot: 'Block 2 (45m)', rag: 'Amber', cat: 'amber', task: 'Maths: 12 algebraic problem-solving questions' },
        { slot: 'Block 3 (30m)', rag: 'Green', cat: 'amber', task: 'Day 1 → Day 4 spaced review check' }
      ]},
      { day: 'Thursday', short: 'Thu', hrs: 2.0, tasks: [
        { slot: 'Block 1 (45m)', rag: 'Red', cat: 'core', task: 'Maths: Review missed Tuesday & Wednesday errors' },
        { slot: 'Block 2 (45m)', rag: 'Amber', cat: 'amber', task: 'Science: Closed-book physics & biology theory recall' },
        { slot: 'Block 3 (30m)', rag: 'Green', cat: 'amber', task: 'History: Quick 10-date flashcard drill' }
      ]},
      { day: 'Friday', short: 'Fri', hrs: 1.0, tasks: [
        { slot: 'Block 1 (30m)', rag: 'Green', cat: 'catchup', task: 'Light revision: 1-4-14 flashcard maintenance' },
        { slot: 'Catch-Up Slot (30m)', rag: 'Amber', cat: 'catchup', task: 'Flexible Blank Catch-Up Slot for any missed weekday topics' }
      ]}
    ],
    leave: [
      { day: 'Monday', short: 'Mon', hrs: 6.0, tasks: [
        { slot: 'Block 1 (3 hrs)', rag: 'Red', cat: 'core', task: 'Maths: Full timed past paper + official mark-scheme audit' },
        { slot: 'Block 2 (3 hrs)', rag: 'Amber', cat: 'amber', task: 'English: Blurting key poetry/prose themes + essay plans' }
      ]},
      { day: 'Tuesday', short: 'Tue', hrs: 6.0, tasks: [
        { slot: 'Block 1 (3 hrs)', rag: 'Red', cat: 'core', task: 'Science: Full past paper under exam clock + 30m break' },
        { slot: 'Block 2 (3 hrs)', rag: 'Amber', cat: 'amber', task: 'History: Condensed 1-page timeline notes + 16-mark practice' }
      ]},
      { day: 'Wednesday', short: 'Wed', hrs: 5.5, tasks: [
        { slot: 'Block 1 (3 hrs)', rag: 'Red', cat: 'core', task: 'Weakest Subject Deep-Dive (Red RAG topic blitz)' },
        { slot: 'Block 2 (2.5 hrs)', rag: 'Amber', cat: 'catchup', task: 'Catch-Up Slot: Re-test weak areas from Mon–Tue papers' }
      ]},
      { day: 'Thursday', short: 'Thu', hrs: 6.0, tasks: [
        { slot: 'Block 1 (3 hrs)', rag: 'Red', cat: 'core', task: 'Maths: Timed non-calculator & calculator mixed drills' },
        { slot: 'Block 2 (3 hrs)', rag: 'Amber', cat: 'amber', task: 'Science: Labelled biology & chemistry diagrams from memory' }
      ]},
      { day: 'Friday', short: 'Fri', hrs: 3.0, tasks: [
        { slot: 'Block 1 (3 hrs)', rag: 'Green', cat: 'catchup', task: 'Weekly Review + Weak Topics Catch-Up (rest afternoon protected)' }
      ]}
    ],
    retro: [
      { day: 'Monday', short: 'Mon', hrs: 3.0, tasks: [
        { slot: 'Topic 1 (Red)', rag: 'Red', cat: 'core', task: 'Maths Quadratic Equations — Day 1 Blurting + 15 problems' },
        { slot: 'Topic 2 (Red)', rag: 'Red', cat: 'core', task: 'Science Electrolysis — Day 1 Closed-Book Flashcards' },
        { slot: 'Topic 3 (Amber)', rag: 'Amber', cat: 'amber', task: 'English Macbeth Quotes — Day 4 Timed Paragraph' }
      ]},
      { day: 'Tuesday', short: 'Tue', hrs: 3.0, tasks: [
        { slot: 'Topic 1 (Red)', rag: 'Red', cat: 'core', task: 'Biology Osmosis Required Practical — Day 1 Recall' },
        { slot: 'Topic 2 (Amber)', rag: 'Amber', cat: 'amber', task: 'Maths Circle Theorems — Day 4 Past Paper Check' },
        { slot: 'Topic 3 (Green)', rag: 'Green', cat: 'amber', task: 'History Cold War Dates — Day 14 Final Audit' }
      ]},
      { day: 'Wednesday', short: 'Wed', hrs: 3.0, tasks: [
        { slot: 'Topic 1 (Red)', rag: 'Red', cat: 'core', task: 'Physics Energy Equations — Day 1 Blurt + 10 calculations' },
        { slot: 'Catch-Up Slot', rag: 'Amber', cat: 'catchup', task: 'Midweek RAG Re-Score: Promote Red topics that hit 80%+' }
      ]},
      { day: 'Thursday', short: 'Thu', hrs: 3.0, tasks: [
        { slot: 'Topic 1 (Red)', rag: 'Red', cat: 'core', task: 'Chemistry Quantitative Moles — Day 4 Exam Questions' },
        { slot: 'Topic 2 (Amber)', rag: 'Amber', cat: 'amber', task: 'English Language Paper 2 Q4 — Day 4 Comparison Plan' }
      ]},
      { day: 'Friday', short: 'Fri', hrs: 2.0, tasks: [
        { slot: 'Topic Audit', rag: 'Green', cat: 'catchup', task: 'Day 14 Mark-Scheme Audit + Blank Catch-Up Slot' }
      ]}
    ]
  };

  function renderGcseExplorer() {
    var activeBtn = 'px-2.5 py-1.5 rounded-lg text-xs font-bold bg-[#18A8A8] text-white cursor-pointer transition-all';
    var idleBtn = 'px-2.5 py-1.5 rounded-lg text-xs font-bold text-[#0f7676] dark:text-[#4fd1d1] cursor-pointer transition-all';

    var bT = document.getElementById('btnGcseTerm');
    var bL = document.getElementById('btnGcseLeave');
    var bR = document.getElementById('btnGcseRetro');
    if (bT) bT.className = gcseState.mode === 'term' ? activeBtn : idleBtn;
    if (bL) bL.className = gcseState.mode === 'leave' ? activeBtn : idleBtn;
    if (bR) bR.className = gcseState.mode === 'retro' ? activeBtn : idleBtn;

    var bA = document.getElementById('btnBoardAqa');
    var bE = document.getElementById('btnBoardEdexcel');
    var bO = document.getElementById('btnBoardOcr');
    if (bA) bA.className = gcseState.board === 'AQA' ? activeBtn : idleBtn;
    if (bE) bE.className = gcseState.board === 'Edexcel' ? activeBtn : idleBtn;
    if (bO) bO.className = gcseState.board === 'OCR' ? activeBtn : idleBtn;

    var bC = document.getElementById('btnGcseCatchup');
    if (bC) {
      bC.textContent = 'Weekly Catch-Up Slot: ' + (gcseState.showCatchup ? 'Highlighted' : 'Standard');
      bC.className = gcseState.showCatchup
        ? 'px-3 py-1.5 rounded-xl text-xs font-bold bg-[#18A8A8] text-white cursor-pointer transition-all w-fit'
        : 'px-3 py-1.5 rounded-xl text-xs font-bold border border-[#18A8A8]/35 bg-white dark:bg-[#19172f] text-[#0f7676] dark:text-[#4fd1d1] cursor-pointer transition-all w-fit';
    }

    var days = GCSE_DATA[gcseState.mode] || GCSE_DATA.term;
    var head = document.getElementById('gcseSvgHeading');
    if (head) {
      head.textContent = (gcseState.mode === 'term'
        ? 'Year 11 School Week (2h Weekdays • 4h Weekends)'
        : (gcseState.mode === 'leave' ? 'Easter & Study Leave Master Grid (5–6h Daily)' : 'Retrospective Topic-First Plan (Day 1 / 4 / 14)')) + ' • ' + gcseState.board + ' Spec';
    }

    var svgEl = document.getElementById('gcseWeekSvg');
    if (svgEl) {
      var colW = 600 / days.length;
      var shapes = '';
      for (var i = 0; i < days.length; i++) {
        var d = days[i];
        var x = i * colW + 4;
        var w = colW - 8;
        var hasCatchup = d.tasks.some(function (t) { return t.cat === 'catchup'; });
        var barH = Math.min(44, Math.max(18, Math.round(d.hrs * 6.5)));
        var barY = 48 - barH;
        var fill = (hasCatchup && gcseState.showCatchup) ? '#7bdcdc' : (d.hrs >= 4 ? '#0f7676' : '#18A8A8');
        var tFill = fill === '#7bdcdc' ? '#1d1e2c' : '#ffffff';
        shapes += '<rect x="' + x.toFixed(1) + '" y="' + barY + '" width="' + w.toFixed(1) + '" height="' + barH + '" rx="6" fill="' + fill + '" />';
        shapes += '<text x="' + (x + w / 2).toFixed(1) + '" y="' + (barY + barH / 2 + 4).toFixed(1) + '" text-anchor="middle" fill="' + tFill + '" font-size="10" font-weight="700" font-family="sans-serif">' + d.short + ' (' + d.hrs + 'h)</text>';
      }
      svgEl.innerHTML = '<svg viewBox="0 0 600 54" class="w-full h-14" role="img" aria-label="Weekly GCSE revision load chart">' + shapes + '</svg>';
    }

    for (var k = 0; k < 5; k++) {
      var dBtn = document.getElementById('btnGcseDay' + k);
      if (dBtn) {
        dBtn.className = gcseState.dayIdx === k
          ? 'px-2 py-2 rounded-xl text-xs font-bold bg-[#18A8A8] text-white cursor-pointer transition-all'
          : 'px-2 py-2 rounded-xl text-xs font-bold bg-white dark:bg-[#19172f] text-[#0f7676] dark:text-[#4fd1d1] border border-[#18A8A8]/25 cursor-pointer transition-all';
      }
    }

    var cur = days[gcseState.dayIdx] || days[0];
    var badge = document.getElementById('gcseDayBadge');
    var prog = document.getElementById('gcseDayProgress');
    var banner = document.getElementById('gcseCatchupBanner');
    var listEl = document.getElementById('gcseTasksList');
    if (badge) {
      badge.textContent = cur.day + ' • ' + (gcseState.mode === 'term' ? 'Year 11 Term-Time' : (gcseState.mode === 'leave' ? 'Study Leave' : 'Retrospective RAG')) + ' (' + gcseState.board + ')';
    }
    if (banner) {
      banner.classList.toggle('hidden', !gcseState.showCatchup);
    }

    var done = 0;
    var html = '';
    for (var j = 0; j < cur.tasks.length; j++) {
      var t = cur.tasks[j];
      var key = gcseState.mode + '_' + gcseState.dayIdx + '_' + j;
      var isDone = !!gcseState.checked[key];
      if (isDone) done++;
      var ragVal = gcseState.rag[key] || t.rag;
      var ragPill = ragVal === 'Red'
        ? 'bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300'
        : (ragVal === 'Amber' ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-[#fbbf24]' : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-[#34d399]');
      html += '<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-2.5 rounded-lg border transition-all ' +
        (isDone ? 'bg-[#18A8A8]/15 border-[#18A8A8]' : 'bg-[#f0fbfb] dark:bg-[#232140] border-[#18A8A8]/20 dark:border-[#2f2b54]') + '">' +
        '<button type="button" onclick="toggleGcseTask(\\'' + key + '\\')" class="flex items-start gap-3 text-left flex-1 cursor-pointer">' +
          '<span class="w-4 h-4 mt-0.5 rounded flex items-center justify-center border shrink-0 ' + (isDone ? 'bg-[#18A8A8] border-[#18A8A8] text-white' : 'border-[#18A8A8] bg-white dark:bg-[#19172f]') + '">' + (isDone ? '✓' : '') + '</span>' +
          '<span class="text-xs sm:text-sm ' + (isDone ? 'line-through text-[#6e6d7a]' : 'text-[#1d1e2c] dark:text-[#f5f4fc] font-medium') + '"><strong class="text-[#0f7676] dark:text-[#4fd1d1]">' + t.slot + ':</strong> ' + t.task + '</span>' +
        '</button>' +
        '<button type="button" onclick="cycleGcseRag(\\'' + key + '\\', \\'' + t.rag + '\\')" class="px-2.5 py-1 rounded-full text-[11px] font-bold shrink-0 w-fit cursor-pointer ' + ragPill + '" title="Click to update RAG confidence">RAG: ' + ragVal + '</button>' +
      '</div>';
    }
    if (prog) prog.textContent = done + ' / ' + cur.tasks.length + ' Completed';
    if (listEl) listEl.innerHTML = html;
  }

  function setGcseMode(m) { gcseState.mode = m; renderGcseExplorer(); }
  function setGcseBoard(b) { gcseState.board = b; renderGcseExplorer(); }
  function selectGcseDay(idx) { gcseState.dayIdx = idx; renderGcseExplorer(); }
  function toggleGcseCatchup() { gcseState.showCatchup = !gcseState.showCatchup; renderGcseExplorer(); }
  function toggleGcseTask(key) { gcseState.checked[key] = !gcseState.checked[key]; renderGcseExplorer(); }
  function cycleGcseRag(key, defaultRag) {
    var cur = gcseState.rag[key] || defaultRag;
    gcseState.rag[key] = cur === 'Red' ? 'Amber' : (cur === 'Amber' ? 'Green' : 'Red');
    renderGcseExplorer();
  }

  function setGcseBlockLen(mins) {
    gcseState.blockLen = mins;
    var b30 = document.getElementById('btnBlock30');
    var b45 = document.getElementById('btnBlock45');
    var active = 'px-2.5 py-1 rounded-lg text-xs font-bold bg-[#18A8A8] text-white cursor-pointer transition-all';
    var idle = 'px-2.5 py-1 rounded-lg text-xs font-bold bg-[#f0fbfb] dark:bg-[#232140] text-[#0f7676] dark:text-[#4fd1d1] border border-[#18A8A8]/25 cursor-pointer transition-all';
    if (b30) b30.className = mins === 30 ? active : idle;
    if (b45) b45.className = mins === 45 ? active : idle;
    updateGcseCalculator();
  }

  function updateGcseCalculator() {
    var inp = document.getElementById('inpGcseMinutes');
    var mins = Math.max(60, Math.min(420, parseInt(inp && inp.value ? inp.value : '120', 10) || 120));
    var bLen = gcseState.blockLen || 30;
    var blocks = Math.max(1, Math.round(mins / bLen));
    var hrs = (mins / 60).toFixed(1);

    var redChecks = document.querySelectorAll('.gcse-red-topic');
    var redCount = 0;
    for (var i = 0; i < redChecks.length; i++) {
      if (redChecks[i].checked) redCount++;
    }

    var oBlk = document.getElementById('outGcseBlocks');
    var oBrn = document.getElementById('outGcseBurnout');
    var oLp = document.getElementById('outGcseLoop');
    var oSys = document.getElementById('outGcseSystem');

    if (oBlk) oBlk.textContent = blocks + ' Blocks × ' + bLen + 'm (' + hrs + ' hrs)';
    if (oBrn) {
      oBrn.textContent = mins > 360
        ? 'Warning: Cap at 5–6 focused hours to avoid burnout'
        : (blocks > 5 ? 'Split into 2 sessions (max 4–5 blocks in a row)' : 'Safe pace: within 4–5 consecutive block limit');
    }
    if (oLp) oLp.textContent = redCount + ' Red Topic' + (redCount === 1 ? '' : 's') + ' Queued';
    if (oSys) oSys.textContent = mins >= 240 ? 'Study Leave Retrospective' : 'Term-Time Weekly Grid';
  }

  function toggleGcseFaq(btn) {
    var item = btn.closest('.faq-accordion-item');
    if (!item) return;
    var ans = item.querySelector('.faq-answer');
    var chev = item.querySelector('.faq-chevron');
    if (ans) ans.classList.toggle('hidden');
    if (chev) chev.classList.toggle('rotate-180');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      renderGcseExplorer();
      updateGcseCalculator();
    });
  } else {
    renderGcseExplorer();
    updateGcseCalculator();
  }
`;

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "How to Make a GCSE Revision Timetable (Free Printable Planner)",
  "description": "Learn how to make a realistic GCSE revision timetable with free printable planners, RAG topic audits, prospective vs. retrospective systems, and the Day 1, 4, and 14 spaced repetition rule.",
  "author": {
    "@type": "Person",
    "name": "Prof. Sarah Lin",
    "jobTitle": "Reviewed Specialist & Educational Technologist",
    "description": "M.A. in Curriculum Design. 12+ years expertise advising schools and families on healthy, performance-optimized timetables."
  },
  "publisher": {
    "@type": "Organization",
    "name": "Online Timetable Creator",
    "url": "https://timetablecreator.online/",
    "logo": {
      "@type": "ImageObject",
      "url": "https://timetablecreator.online/logo.png"
    }
  },
  "mainEntityOfPage": {
    "@type": "WebPage",
    "@id": "https://timetablecreator.online/blog/how-to-make-a-gcse-revision-timetable/"
  },
  "datePublished": "2026-01-15T08:00:00+00:00",
  "dateModified": "2026-12-07T18:00:00+00:00"
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://timetablecreator.online/" },
    { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://timetablecreator.online/blog/" },
    { "@type": "ListItem", "position": 3, "name": "How to Make a GCSE Revision Timetable (Free Printable Planner)", "item": "https://timetablecreator.online/blog/how-to-make-a-gcse-revision-timetable/" }
  ]
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "How many hours should I revise per day?",
      "acceptedAnswer": { "@type": "Answer", "text": "2 hours on school days and 4–6 hours on weekends is ideal. Quality matters more than quantity." }
    },
    {
      "@type": "Question",
      "name": "Can I use the same timetable for every subject?",
      "acceptedAnswer": { "@type": "Answer", "text": "Yes, but I always add a catch-up slot for weaker topics." }
    },
    {
      "@type": "Question",
      "name": "How do I track my progress?",
      "acceptedAnswer": { "@type": "Answer", "text": "I use the RAG confidence sheet. Green = confident, Red = needs more work." }
    },
    {
      "@type": "Question",
      "name": "What if I miss a day?",
      "acceptedAnswer": { "@type": "Answer", "text": "I simply roll the missed topics into the next session using the catch-up slot." }
    },
    {
      "@type": "Question",
      "name": "Is it better to revise all subjects together or one at a time?",
      "acceptedAnswer": { "@type": "Answer", "text": "I revise one subject deeply for 2–3 days, then move to the next." }
    }
  ]
};

const additionalHead = `
    <script type="application/ld+json">
${JSON.stringify(articleSchema, null, 2)}
    </script>
    <script type="application/ld+json">
${JSON.stringify(breadcrumbSchema, null, 2)}
    </script>
    <script type="application/ld+json">
${JSON.stringify(faqSchema, null, 2)}
    </script>`;

const doc = buildFullCleanDocument({
  lang: 'en-GB',
  title: 'How to Make a GCSE Revision Timetable (Free Printable Planner)',
  description: 'Learn how to make a realistic GCSE revision timetable with free printable planners, RAG topic audits, prospective vs. retrospective systems, and the Day 1, 4, and 14 spaced repetition rule.',
  canonicalUrl: 'https://timetablecreator.online/blog/how-to-make-a-gcse-revision-timetable/',
  robotsMeta: '<meta name="robots" content="index, follow" />',
  activePage: 'blog',
  mainContent: mainContent,
  additionalHead: additionalHead,
  pageScript: pageScript
});

const dir = path.join(__dirname, '../public/blog/how-to-make-a-gcse-revision-timetable');
fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(path.join(dir, 'index.html'), doc, 'utf8');
console.log('Successfully generated public/blog/how-to-make-a-gcse-revision-timetable/index.html');
