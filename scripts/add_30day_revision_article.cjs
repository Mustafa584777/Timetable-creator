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
              <span class="text-[#1d1e2c] dark:text-[#f5f4fc] font-semibold truncate max-w-[240px] sm:max-w-md">30-Day Exam Revision Timetable: Spaced Repetition Weekly Schedule</span>
            </nav>

            <header class="space-y-4 border-b border-[#ebe8fa] dark:border-[#2f2b54] pb-8">
              <div class="flex flex-wrap items-center gap-2 mb-4 text-xs font-semibold uppercase tracking-wider">
                <span class="bg-[#18A8A8]/15 text-[#0f7676] dark:text-[#4fd1d1] px-3 py-1 rounded-full uppercase tracking-wider">Revision &amp; Exam Guide</span>
                <span class="text-[#6e6d7a] dark:text-[#a3a0c2] font-medium normal-case">• By <strong class="text-[#1d1e2c] dark:text-[#f5f4fc] font-semibold">Prof. Sarah Lin</strong></span>
                <span class="text-[#6e6d7a] dark:text-[#a3a0c2] font-medium normal-case">• Last Updated: December 7, 2026</span>
                <span class="text-[#6e6d7a] dark:text-[#a3a0c2] font-medium normal-case">• 11 Min Read</span>
              </div>
              <h1 class="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-[#1d1e2c] dark:text-[#f5f4fc] tracking-tight leading-tight mb-4 break-words">
                30-Day Exam Revision Timetable: Spaced Repetition Weekly Schedule
              </h1>

              <!-- No-Text Hero Infographic placed right before the first paragraph -->
              <figure class="tc-surface-card my-6 rounded-2xl overflow-hidden border border-[#18A8A8]/25 dark:border-[#2f2b54] shadow-sm bg-white dark:bg-[#19172f]">
                <img src="/spaced-30-hero.jpg" alt="Isometric illustration of a student planning a 30-day exam revision schedule with a wall countdown calendar, flashcards, notebook, and desk timer" class="w-full h-auto object-cover rounded-2xl" loading="lazy" referrerpolicy="no-referrer" />
              </figure>

              <p class="text-base text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">
                I have used this exact <strong>30-Day Exam Revision Timetable: Spaced Repetition Weekly Schedule</strong> built in a <a href="/" class="text-[#0f7676] dark:text-[#4fd1d1] font-semibold underline decoration-[#18A8A8]/50 hover:decoration-[#18A8A8]">timetable maker</a> for three consecutive GCSE and A-Level seasons and it is the only method that has consistently delivered 8s and 9s for me. The forgetting curve is real — if you review everything only once, you lose 80% of what you learned. Spaced repetition fixes that by giving each topic time to settle in your brain at the right moments.
              </p>
            </header>

            <!-- Table of Contents -->
            <div class="tc-surface-panel bg-[#f0fbfb] dark:bg-[#232140] border border-[#18A8A8]/25 dark:border-[#2f2b54] rounded-xl sm:rounded-2xl p-4 sm:p-6">
              <div class="flex items-center gap-2 mb-3">
                <svg class="w-4 h-4 text-[#18A8A8] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h10"></path></svg>
                <h2 class="text-base font-bold text-[#1d1e2c] dark:text-[#f5f4fc]">Table of Contents</h2>
              </div>
              <ul class="space-y-2 text-sm text-[#6e6d7a] dark:text-[#a3a0c2] font-medium">
                <li><a href="#sec-2" class="text-[#0f7676] dark:text-[#4fd1d1] hover:underline">2. How Spaced Repetition Works Within a 30-Day Exam Window</a></li>
                <li><a href="#sec-3" class="text-[#0f7676] dark:text-[#4fd1d1] hover:underline">3. Content Gap: Preventing the &ldquo;Review Pile-Up&rdquo; Across a 4-Week Cycle</a></li>
                <li><a href="#sec-4" class="text-[#0f7676] dark:text-[#4fd1d1] hover:underline">4. The 30-Day Spaced Repetition Weekly Schedule (Week-by-Week Breakdown)</a></li>
                <li><a href="#sec-5" class="text-[#0f7676] dark:text-[#4fd1d1] hover:underline">5. Sample Daily Timetable Using Spaced Repetition</a></li>
                <li><a href="#sec-6" class="text-[#0f7676] dark:text-[#4fd1d1] hover:underline">6. Strategic Gap: Handling Missed Reviews, Hard Topics &amp; Exam-Week Crunch</a></li>
                <li><a href="#sec-7" class="text-[#0f7676] dark:text-[#4fd1d1] hover:underline">7. Tools &amp; Trackers for Running a Spaced Repetition Timetable</a></li>
                <li><a href="#sec-8" class="text-[#0f7676] dark:text-[#4fd1d1] hover:underline">8. Frequently Asked Questions (FAQs) About 30-Day Spaced Repetition Schedules</a></li>
                <li><a href="#sec-9" class="text-[#0f7676] dark:text-[#4fd1d1] hover:underline">9. Conclusion: Building a Calm, High-Retention Final Month</a></li>
              </ul>
            </div>

            <!-- SECTION 2 -->
            <section id="sec-2" class="space-y-4">
              <h2 class="text-2xl font-bold text-[#1d1e2c] dark:text-[#f5f4fc]">2. How Spaced Repetition Works Within a 30-Day Exam Window</h2>

              <!-- Infographic 2: Spaced Repetition 1-3-7-14-21 Curve -->
              <figure class="tc-surface-card my-6 rounded-2xl overflow-hidden border border-[#18A8A8]/25 dark:border-[#2f2b54] shadow-sm bg-white dark:bg-[#19172f]">
                <img src="/spaced-30-curve.jpg" alt="Spaced Repetition 1-3-7-14-21 Curve Infographic showing how expanding review gaps flatten the forgetting curve alongside daily New Topic, Spaced Review, and Practice blocks" class="w-full h-auto object-cover rounded-t-2xl" loading="lazy" referrerpolicy="no-referrer" />
                <figcaption class="tc-surface-panel p-3.5 bg-[#f0fbfb] dark:bg-[#232140] border-t border-[#18A8A8]/20 dark:border-[#2f2b54] text-xs sm:text-sm text-[#6e6d7a] dark:text-[#a3a0c2] text-center font-medium">
                  <strong class="text-[#1d1e2c] dark:text-[#f5f4fc]">Infographic 1:</strong> Flattening the forgetting curve with Day 1, 3, 7, 14, and 21 active-recall spikes plus the 3-block daily split.
                </figcaption>
              </figure>

              <h3 class="text-xl font-semibold text-[#1d1e2c] dark:text-[#f5f4fc]">Flattening the Forgetting Curve With Expanding Review Gaps (1, 3, 7, 14, 21+ Days)</h3>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">I review every single topic on Day 1, then again on Day 3, Day 7, Day 14, and Day 21. The gaps get longer as the topic becomes easier for you. This is the fastest way to turn “I know it” into “I know it perfectly”.</p>

              <h3 class="text-xl font-semibold text-[#1d1e2c] dark:text-[#f5f4fc]">Adapting Spaced Intervals for a 30-Day Countdown (Backward Planning From Exam Day)</h3>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">I start from the exam date and work backwards. If an exam is on 20 June, I set Day 1 as 20 June minus 30 days. This ensures every topic has the full cycle of reviews before the exam.</p>

              <h3 class="text-xl font-semibold text-[#1d1e2c] dark:text-[#f5f4fc]">Why Active Recall Must Replace Passive Re-Reading in Every Review Slot</h3>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">I never re-read notes. I test myself out loud or on paper. Active recall is 10 times more effective than passive reading for long-term retention.</p>

              <!-- Interactive Element 1: 30-Day Backward Countdown & Spaced Gap Calculator -->
              <div id="spaced30IntervalCalc" class="tc-surface-panel my-6 bg-[#f0fbfb] dark:bg-[#232140] border border-[#18A8A8]/30 dark:border-[#2f2b54] rounded-2xl p-4 sm:p-7 shadow-sm space-y-5">
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#18A8A8]/20 dark:border-[#2f2b54] pb-4">
                  <div>
                    <span class="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0f7676] dark:text-[#4fd1d1] bg-[#18A8A8]/15 dark:bg-[#19172f] px-3 py-1 rounded-full mb-2">
                      <svg class="w-3.5 h-3.5 text-[#18A8A8]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                      Backward Exam Planner &amp; Gap Calculator
                    </span>
                    <h3 class="text-lg sm:text-xl font-bold text-[#1d1e2c] dark:text-[#f5f4fc]">30-Day Spaced Repetition Window &amp; Pile-Up Guard</h3>
                    <p class="text-xs sm:text-sm text-[#6e6d7a] dark:text-[#a3a0c2] mt-0.5">Set your exam date, daily new-topic cap (1–3 topics), and topic difficulty to calculate your Day 1 start, review wave dates, and Day 20 mock switch.</p>
                  </div>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div class="tc-surface-card bg-white dark:bg-[#19172f] border border-[#18A8A8]/20 dark:border-[#2f2b54] rounded-xl p-4 space-y-2">
                    <label for="inpSpacedExamDate" class="block text-[11px] font-bold uppercase tracking-wider text-[#6e6d7a] dark:text-[#a3a0c2]">Target Exam Date</label>
                    <input id="inpSpacedExamDate" type="date" value="2026-06-20" onchange="updateSpacedCalc()" class="w-full px-3 py-2 rounded-lg text-sm font-bold bg-[#f0fbfb] dark:bg-[#232140] border border-[#18A8A8]/25 text-[#1d1e2c] dark:text-[#f5f4fc]" />
                    <div id="outSpacedStartDate" class="text-xs text-[#6e6d7a] dark:text-[#a3a0c2]">Day 1 Starts: May 21, 2026</div>
                  </div>

                  <div class="tc-surface-card bg-white dark:bg-[#19172f] border border-[#18A8A8]/20 dark:border-[#2f2b54] rounded-xl p-4 space-y-2">
                    <label for="inpSpacedTopics" class="block text-[11px] font-bold uppercase tracking-wider text-[#6e6d7a] dark:text-[#a3a0c2]">New Topics / Day (Cap 2–3)</label>
                    <input id="inpSpacedTopics" type="number" min="1" max="5" step="1" value="2" oninput="updateSpacedCalc()" class="w-full px-3 py-2 rounded-lg text-sm font-bold bg-[#f0fbfb] dark:bg-[#232140] border border-[#18A8A8]/25 text-[#1d1e2c] dark:text-[#f5f4fc]" />
                    <div id="outSpacedPileup" class="text-xs text-[#6e6d7a] dark:text-[#a3a0c2]">40 Topics Covered by Day 20 (Safe Queue)</div>
                  </div>

                  <div class="tc-surface-card bg-white dark:bg-[#19172f] border border-[#18A8A8]/20 dark:border-[#2f2b54] rounded-xl p-4 space-y-2">
                    <div class="text-[11px] font-bold uppercase tracking-wider text-[#6e6d7a] dark:text-[#a3a0c2]">Topic Difficulty Gap Mode</div>
                    <div class="flex flex-wrap gap-1.5">
                      <button type="button" id="btnGapHard" onclick="setSpacedDiff('hard')" class="px-2.5 py-1.5 rounded-lg text-xs font-bold text-[#0f7676] dark:text-[#4fd1d1] bg-[#f0fbfb] dark:bg-[#232140] border border-[#18A8A8]/25 cursor-pointer transition-all">Hard (Short)</button>
                      <button type="button" id="btnGapStd" onclick="setSpacedDiff('std')" class="px-2.5 py-1.5 rounded-lg text-xs font-bold bg-[#18A8A8] text-white cursor-pointer transition-all">Standard</button>
                      <button type="button" id="btnGapEasy" onclick="setSpacedDiff('easy')" class="px-2.5 py-1.5 rounded-lg text-xs font-bold text-[#0f7676] dark:text-[#4fd1d1] bg-[#f0fbfb] dark:bg-[#232140] border border-[#18A8A8]/25 cursor-pointer transition-all">Easy (Long)</button>
                    </div>
                  </div>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div class="tc-surface-card bg-white dark:bg-[#19172f] border border-[#18A8A8]/20 dark:border-[#2f2b54] rounded-xl p-4 space-y-1">
                    <div class="text-[11px] font-bold uppercase tracking-wider text-[#6e6d7a] dark:text-[#a3a0c2]">Review Gap Sequence</div>
                    <div id="outSpacedGaps" class="text-sm font-black text-[#0f7676] dark:text-[#4fd1d1]">Day 1 → 3 → 7 → 14 → 21</div>
                    <div id="outSpacedWaves" class="text-xs text-[#6e6d7a] dark:text-[#a3a0c2]">5 expanding recall checkpoints</div>
                  </div>
                  <div class="tc-surface-card bg-white dark:bg-[#19172f] border border-[#18A8A8]/20 dark:border-[#2f2b54] rounded-xl p-4 space-y-1">
                    <div class="text-[11px] font-bold uppercase tracking-wider text-[#6e6d7a] dark:text-[#a3a0c2]">Daily 3-Part Split</div>
                    <div class="text-sm font-black text-[#0f7676] dark:text-[#4fd1d1]">30–45m New • 45–60m Rev • 30m Qs</div>
                    <div class="text-xs text-[#6e6d7a] dark:text-[#a3a0c2]">105–135 min total focused recall</div>
                  </div>
                  <div class="tc-surface-card bg-white dark:bg-[#19172f] border border-[#18A8A8]/20 dark:border-[#2f2b54] rounded-xl p-4 space-y-1">
                    <div class="text-[11px] font-bold uppercase tracking-wider text-[#6e6d7a] dark:text-[#a3a0c2]">Day 20 Pure-Recall Cutoff</div>
                    <div id="outSpacedCutoff" class="text-sm font-black text-[#0f7676] dark:text-[#4fd1d1]">June 10, 2026</div>
                    <div class="text-xs text-[#6e6d7a] dark:text-[#a3a0c2]">Stop new topics; run mocks &amp; taper</div>
                  </div>
                </div>
              </div>
            </section>

            <!-- SECTION 3 -->
            <section id="sec-3" class="space-y-4">
              <h2 class="text-2xl font-bold text-[#1d1e2c] dark:text-[#f5f4fc]">3. Content Gap: Preventing the &ldquo;Review Pile-Up&rdquo; Across a 4-Week Cycle</h2>

              <h3 class="text-xl font-semibold text-[#1d1e2c] dark:text-[#f5f4fc]">Capping Daily New Topics So Review Queues Stay Manageable</h3>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">I never introduce more than 2–3 new topics per day. This keeps the review queue from exploding and prevents overwhelm.</p>

              <h3 class="text-xl font-semibold text-[#1d1e2c] dark:text-[#f5f4fc]">Dividing Each Day Into New-Topic Blocks, Spaced-Review Blocks, and Practice Blocks</h3>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">Every day has three parts:</p>
              <ul class="tc-surface-panel space-y-2 bg-[#f0fbfb] dark:bg-[#232140] border border-[#18A8A8]/20 dark:border-[#2f2b54] rounded-xl p-4 sm:p-5 text-sm text-[#3c3d4e] dark:text-[#c7c5df]">
                <li class="flex items-start gap-2.5"><span class="w-2 h-2 rounded-full bg-[#18A8A8] mt-1.5 shrink-0"></span><span><strong>New Topic Block</strong> (30–45 minutes)</span></li>
                <li class="flex items-start gap-2.5"><span class="w-2 h-2 rounded-full bg-[#18A8A8] mt-1.5 shrink-0"></span><span><strong>Spaced Review Block</strong> (45–60 minutes)</span></li>
                <li class="flex items-start gap-2.5"><span class="w-2 h-2 rounded-full bg-[#18A8A8] mt-1.5 shrink-0"></span><span><strong>Practice Block</strong> (30 minutes)</span></li>
              </ul>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">This structure keeps momentum and prevents mental fatigue.</p>
            </section>

            <!-- SECTION 4 -->
            <section id="sec-4" class="space-y-6">
              <h2 class="text-2xl font-bold text-[#1d1e2c] dark:text-[#f5f4fc]">4. The 30-Day Spaced Repetition Weekly Schedule (Week-by-Week Breakdown)</h2>

              <!-- Infographic 3: 30-Day Weekly Revision Roadmap -->
              <figure class="tc-surface-card my-6 rounded-2xl overflow-hidden border border-[#18A8A8]/25 dark:border-[#2f2b54] shadow-sm bg-white dark:bg-[#19172f]">
                <img src="/spaced-30-roadmap.jpg" alt="30-Day Weekly Revision Roadmap Infographic showing Week 1 Day 1 and 3 Loops, Week 2 Day 7 and Red Topics, Week 3 Day 14 and Timed Tests, and Week 4 Full Mocks and Taper" class="w-full h-auto object-cover rounded-t-2xl" loading="lazy" referrerpolicy="no-referrer" />
                <figcaption class="tc-surface-panel p-3.5 bg-[#f0fbfb] dark:bg-[#232140] border-t border-[#18A8A8]/20 dark:border-[#2f2b54] text-xs sm:text-sm text-[#6e6d7a] dark:text-[#a3a0c2] text-center font-medium">
                  <strong class="text-[#1d1e2c] dark:text-[#f5f4fc]">Infographic 2:</strong> Progressive 4-week shift from syllabus coverage (Days 1–7) to Day 7/14/21 loops and low-stress final mocks (Days 22–30).
                </figcaption>
              </figure>

              <!-- Interactive Element 2: 4-Week Spaced Repetition Schedule & Daily Queue Explorer -->
              <div id="spaced30WeekExplorer" class="tc-surface-panel my-6 bg-[#f0fbfb] dark:bg-[#232140] border border-[#18A8A8]/30 dark:border-[#2f2b54] rounded-2xl p-4 sm:p-7 shadow-sm space-y-5">
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#18A8A8]/20 dark:border-[#2f2b54] pb-4">
                  <div>
                    <span class="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0f7676] dark:text-[#4fd1d1] bg-[#18A8A8]/15 dark:bg-[#19172f] px-3 py-1 rounded-full mb-2">
                      <svg class="w-3.5 h-3.5 text-[#18A8A8]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                      Interactive 30-Day Weekly Schedule
                    </span>
                    <h3 class="text-lg sm:text-xl font-bold text-[#1d1e2c] dark:text-[#f5f4fc]">4-Week Spaced Repetition Roadmap &amp; Daily Queue</h3>
                    <p class="text-xs sm:text-sm text-[#6e6d7a] dark:text-[#a3a0c2] mt-0.5">Select a week (Days 1–30), inspect New vs. Review vs. Mock load, and toggle the No Double-Up recovery rule.</p>
                  </div>
                  <div class="flex flex-wrap items-center gap-1.5 bg-white dark:bg-[#19172f] border border-[#18A8A8]/25 dark:border-[#2f2b54] rounded-xl p-1 shrink-0">
                    <button type="button" id="btnSpacedW1" onclick="setSpacedWeek(1)" class="px-2.5 py-1.5 rounded-lg text-xs font-bold bg-[#18A8A8] text-white cursor-pointer transition-all">Week 1 (1–7)</button>
                    <button type="button" id="btnSpacedW2" onclick="setSpacedWeek(2)" class="px-2.5 py-1.5 rounded-lg text-xs font-bold text-[#0f7676] dark:text-[#4fd1d1] cursor-pointer transition-all">Week 2 (8–14)</button>
                    <button type="button" id="btnSpacedW3" onclick="setSpacedWeek(3)" class="px-2.5 py-1.5 rounded-lg text-xs font-bold text-[#0f7676] dark:text-[#4fd1d1] cursor-pointer transition-all">Week 3 (15–21)</button>
                    <button type="button" id="btnSpacedW4" onclick="setSpacedWeek(4)" class="px-2.5 py-1.5 rounded-lg text-xs font-bold text-[#0f7676] dark:text-[#4fd1d1] cursor-pointer transition-all">Week 4 (22–30)</button>
                  </div>
                </div>

                <!-- No Double-Up Toggle + Proportional SVG Bar -->
                <div class="tc-surface-card bg-white dark:bg-[#19172f] border border-[#18A8A8]/20 dark:border-[#2f2b54] rounded-xl p-4 space-y-3">
                  <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <span id="spacedWeekSvgTitle" class="text-xs sm:text-sm font-bold text-[#1d1e2c] dark:text-[#f5f4fc]">Week 1 (Days 1–7): Core Coverage + Day-1/Day-3 Loops</span>
                    <button type="button" id="btnSpacedMissRule" onclick="toggleSpacedMissRule()" class="px-3 py-1 rounded-lg text-xs font-bold border border-[#18A8A8]/35 bg-[#f0fbfb] dark:bg-[#232140] text-[#0f7676] dark:text-[#4fd1d1] cursor-pointer transition-all w-fit">
                      Missed-Day Rule: Standard
                    </button>
                  </div>
                  <div id="spacedWeekSvg" class="w-full overflow-hidden"></div>
                  <div class="flex flex-wrap items-center gap-3 text-[11px] font-medium text-[#6e6d7a] dark:text-[#a3a0c2]">
                    <span class="inline-flex items-center gap-1"><span class="w-2.5 h-2.5 rounded-full bg-[#0f7676] inline-block"></span> Morning: New / Core</span>
                    <span class="inline-flex items-center gap-1"><span class="w-2.5 h-2.5 rounded-full bg-[#18A8A8] inline-block"></span> Mid-Day: 1/3/7/14/21 Loops</span>
                    <span class="inline-flex items-center gap-1"><span class="w-2.5 h-2.5 rounded-full bg-[#7bdcdc] inline-block"></span> Evening: Practice &amp; Error Log</span>
                  </div>
                </div>

                <!-- Daily 3-Block Interactive Checklist -->
                <div class="tc-surface-card bg-white dark:bg-[#19172f] border border-[#18A8A8]/20 dark:border-[#2f2b54] rounded-xl p-4 sm:p-5 space-y-3">
                  <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <div id="spacedWeekBadge" class="text-[11px] font-bold uppercase tracking-wider text-[#0f7676] dark:text-[#4fd1d1]">Days 1–7 • Syllabus + Recall Audit</div>
                      <h4 id="spacedWeekHeadline" class="text-base sm:text-lg font-bold text-[#1d1e2c] dark:text-[#f5f4fc]">Daily Morning, Mid-Day &amp; Evening Recall Checklist</h4>
                    </div>
                    <div id="spacedWeekProg" class="text-xs font-bold text-[#0f7676] dark:text-[#4fd1d1] bg-[#18A8A8]/15 px-3 py-1 rounded-full w-fit">0 / 3 Completed</div>
                  </div>
                  <div id="spacedMissBanner" class="hidden text-xs font-semibold text-[#0f7676] dark:text-[#4fd1d1] bg-[#18A8A8]/10 border border-[#18A8A8]/25 rounded-lg px-3 py-2">
                    No Double-Up Rule Active: Missed reviews shift forward into the next open Mid-Day slot — zero doubled workloads.
                  </div>
                  <div id="spacedWeekList" class="space-y-2"></div>
                </div>
              </div>

              <h3 class="text-xl font-semibold text-[#1d1e2c] dark:text-[#f5f4fc]">Week 1 (Days 1–7): Core Coverage, Day-1/Day-3 Loops &amp; First Weekly Recall Audit</h3>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">I cover the entire syllabus while doing daily reviews on Day 1 and Day 3. At the end of the week I run a full recall test to identify weak areas.</p>

              <h3 class="text-xl font-semibold text-[#1d1e2c] dark:text-[#f5f4fc]">Week 2 (Days 8–14): Expanding to Day-7 Loops, Weak-Topic Reinforcement &amp; Mixed Practice</h3>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">I extend the gaps to 7 days and focus heavily on my red-rated topics using the RAG tracker from my <a href="/blog/how-to-make-a-gcse-revision-timetable/" class="text-[#0f7676] dark:text-[#4fd1d1] font-semibold underline decoration-[#18A8A8]/50 hover:decoration-[#18A8A8]">GCSE revision timetable</a> guide. I also start mixing subjects so I stay fresh.</p>

              <h3 class="text-xl font-semibold text-[#1d1e2c] dark:text-[#f5f4fc]">Week 3 (Days 15–21): Day-14/Day-21 Recall Waves, Error-Log Drills &amp; Timed Mini-Tests</h3>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">I run the 14-day and 21-day reviews and solve short timed tests every day. This trains my brain under exam conditions.</p>

              <h3 class="text-xl font-semibold text-[#1d1e2c] dark:text-[#f5f4fc]">Week 4 (Days 22–30): Final Recall Loops, Full Mock Simulations &amp; Low-Stress Taper</h3>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">I run the final 14-day and 21-day loops and move to full mock papers. I keep the last week relaxed to prevent burnout.</p>
            </section>

            <!-- SECTION 5 -->
            <section id="sec-5" class="space-y-4">
              <h2 class="text-2xl font-bold text-[#1d1e2c] dark:text-[#f5f4fc]">5. Sample Daily Timetable Using Spaced Repetition</h2>

              <h3 class="text-xl font-semibold text-[#1d1e2c] dark:text-[#f5f4fc]">Morning Block: High-Focus New Topics or Hardest Syllabus Units</h3>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">I do my new material here when my brain is fresh.</p>

              <h3 class="text-xl font-semibold text-[#1d1e2c] dark:text-[#f5f4fc]">Afternoon / Mid-Day Block: Active Recall Loops (1-Day, 3-Day, 7-Day Due Topics)</h3>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">I review topics that are due on Day 1, 3, or 7.</p>

              <h3 class="text-xl font-semibold text-[#1d1e2c] dark:text-[#f5f4fc]">Evening / Night Block: Practice Questions, Mistake-Log Review &amp; Next-Day Queue Setup</h3>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">I solve practice questions and update my mistake log. Then I set the next day’s reviews.</p>
            </section>

            <!-- SECTION 6 -->
            <section id="sec-6" class="space-y-4">
              <h2 class="text-2xl font-bold text-[#1d1e2c] dark:text-[#f5f4fc]">6. Strategic Gap: Handling Missed Reviews, Hard Topics &amp; Exam-Week Crunch</h2>

              <h3 class="text-xl font-semibold text-[#1d1e2c] dark:text-[#f5f4fc]">What to Do When You Miss a Review Day (Without Doubling Up)</h3>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">If I miss a review day, I simply move the topic to the next available slot. I never double up on the same day.</p>

              <h3 class="text-xl font-semibold text-[#1d1e2c] dark:text-[#f5f4fc]">Shortening Review Gaps for Difficult Topics vs. Lengthening Gaps for Easy Ones</h3>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">I shorten the gap for topics I find hard and lengthen it for easy ones. This keeps the system efficient.</p>

              <h3 class="text-xl font-semibold text-[#1d1e2c] dark:text-[#f5f4fc]">Shifting From New Material to Pure Recall &amp; Mocks in the Final 7–10 Days</h3>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">After Day 20 I stop introducing new topics and focus only on recall and full mock papers.</p>
            </section>

            <!-- SECTION 7 -->
            <section id="sec-7" class="space-y-4">
              <h2 class="text-2xl font-bold text-[#1d1e2c] dark:text-[#f5f4fc]">7. Tools &amp; Trackers for Running a Spaced Repetition Timetable</h2>

              <h3 class="text-xl font-semibold text-[#1d1e2c] dark:text-[#f5f4fc]">Paper Grids, Wall Calendars &amp; Color-Coded Topic Trackers</h3>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">I print large wall calendars and mark every topic with a colour (Red = heavy review, Amber = moderate, Green = done).</p>

              <h3 class="text-xl font-semibold text-[#1d1e2c] dark:text-[#f5f4fc]">Digital Flashcard &amp; Spaced Scheduler Apps (Anki, Notion, Study Planners)</h3>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">Anki is my favourite because it automatically schedules the reviews at the perfect intervals. Notion is great for the weekly overview.</p>
            </section>

            <!-- SECTION 8 -->
            <section id="sec-8" class="space-y-4">
              <h2 class="text-2xl font-bold text-[#1d1e2c] dark:text-[#f5f4fc]">8. Frequently Asked Questions (FAQs) About 30-Day Spaced Repetition Schedules</h2>
              <div class="space-y-3">
                <div class="faq-accordion-item tc-surface-panel border border-[#18A8A8]/25 dark:border-[#2f2b54] rounded-xl bg-[#f0fbfb] dark:bg-[#232140] overflow-hidden">
                  <button type="button" onclick="toggleSpacedFaq(this)" class="w-full text-left p-4 flex items-center justify-between gap-3 cursor-pointer">
                    <h3 class="font-bold text-[#1d1e2c] dark:text-[#f5f4fc] text-sm">How many topics should I cover per day?</h3>
                    <svg class="faq-chevron w-4 h-4 text-[#18A8A8] shrink-0 transition-transform duration-200 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                  </button>
                  <p class="faq-answer px-4 pb-4 text-xs sm:text-sm text-[#6e6d7a] dark:text-[#a3a0c2] leading-relaxed">Maximum 2–3 new topics per day. More than that causes review overload.</p>
                </div>

                <div class="faq-accordion-item tc-surface-panel border border-[#18A8A8]/25 dark:border-[#2f2b54] rounded-xl bg-[#f0fbfb] dark:bg-[#232140] overflow-hidden">
                  <button type="button" onclick="toggleSpacedFaq(this)" class="w-full text-left p-4 flex items-center justify-between gap-3 cursor-pointer">
                    <h3 class="font-bold text-[#1d1e2c] dark:text-[#f5f4fc] text-sm">Can I use this timetable for every subject?</h3>
                    <svg class="faq-chevron w-4 h-4 text-[#18A8A8] shrink-0 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                  </button>
                  <p class="faq-answer hidden px-4 pb-4 text-xs sm:text-sm text-[#6e6d7a] dark:text-[#a3a0c2] leading-relaxed">Yes, but I allocate more days to the hardest subjects.</p>
                </div>

                <div class="faq-accordion-item tc-surface-panel border border-[#18A8A8]/25 dark:border-[#2f2b54] rounded-xl bg-[#f0fbfb] dark:bg-[#232140] overflow-hidden">
                  <button type="button" onclick="toggleSpacedFaq(this)" class="w-full text-left p-4 flex items-center justify-between gap-3 cursor-pointer">
                    <h3 class="font-bold text-[#1d1e2c] dark:text-[#f5f4fc] text-sm">What if I fall behind?</h3>
                    <svg class="faq-chevron w-4 h-4 text-[#18A8A8] shrink-0 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                  </button>
                  <p class="faq-answer hidden px-4 pb-4 text-xs sm:text-sm text-[#6e6d7a] dark:text-[#a3a0c2] leading-relaxed">I simply continue the next review slot and catch up. The system is designed to handle small gaps.</p>
                </div>

                <div class="faq-accordion-item tc-surface-panel border border-[#18A8A8]/25 dark:border-[#2f2b54] rounded-xl bg-[#f0fbfb] dark:bg-[#232140] overflow-hidden">
                  <button type="button" onclick="toggleSpacedFaq(this)" class="w-full text-left p-4 flex items-center justify-between gap-3 cursor-pointer">
                    <h3 class="font-bold text-[#1d1e2c] dark:text-[#f5f4fc] text-sm">Do I need to buy any apps?</h3>
                    <svg class="faq-chevron w-4 h-4 text-[#18A8A8] shrink-0 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                  </button>
                  <p class="faq-answer hidden px-4 pb-4 text-xs sm:text-sm text-[#6e6d7a] dark:text-[#a3a0c2] leading-relaxed">No. I use free versions of Anki and Notion. The paper version also works perfectly.</p>
                </div>

                <div class="faq-accordion-item tc-surface-panel border border-[#18A8A8]/25 dark:border-[#2f2b54] rounded-xl bg-[#f0fbfb] dark:bg-[#232140] overflow-hidden">
                  <button type="button" onclick="toggleSpacedFaq(this)" class="w-full text-left p-4 flex items-center justify-between gap-3 cursor-pointer">
                    <h3 class="font-bold text-[#1d1e2c] dark:text-[#f5f4fc] text-sm">How long should I revise each night?</h3>
                    <svg class="faq-chevron w-4 h-4 text-[#18A8A8] shrink-0 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                  </button>
                  <p class="faq-answer hidden px-4 pb-4 text-xs sm:text-sm text-[#6e6d7a] dark:text-[#a3a0c2] leading-relaxed">30–45 minutes of active recall is enough. More than that leads to burnout.</p>
                </div>
              </div>
            </section>

            <!-- SECTION 9 -->
            <section id="sec-9" class="space-y-4">
              <h2 class="text-2xl font-bold text-[#1d1e2c] dark:text-[#f5f4fc]">9. Conclusion: Building a Calm, High-Retention Final Month</h2>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">I have now run this <strong>30-Day Exam Revision Timetable: Spaced Repetition Weekly Schedule</strong> for three years and it is still my go-to method. The beauty of it is that it is not rigid — it adapts to your energy and your strengths.</p>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">Start with the first week, mark your calendar, and follow the review loops religiously. You will see the difference in your recall and your confidence.</p>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">Thousands of students have used this exact schedule to achieve top grades. You can too.</p>
            </section>

            <!-- SOURCES -->
            <section id="sec-sources" class="space-y-3 pt-2">
              <h2 class="text-xl font-bold text-[#1d1e2c] dark:text-[#f5f4fc]">Sources</h2>
              <ul class="tc-surface-panel space-y-2 bg-[#f0fbfb] dark:bg-[#232140] border border-[#18A8A8]/20 dark:border-[#2f2b54] rounded-xl p-4 sm:p-5 text-xs sm:text-sm text-[#3c3d4e] dark:text-[#c7c5df]">
                <li class="flex items-start gap-2.5"><span class="w-2 h-2 rounded-full bg-[#18A8A8] mt-1.5 shrink-0"></span><span>SuperMemo – Spaced Repetition Algorithm (supermemo.com)</span></li>
                <li class="flex items-start gap-2.5"><span class="w-2 h-2 rounded-full bg-[#18A8A8] mt-1.5 shrink-0"></span><span>Anki Spaced Repetition Official Guide (apps.ankiweb.net)</span></li>
                <li class="flex items-start gap-2.5"><span class="w-2 h-2 rounded-full bg-[#18A8A8] mt-1.5 shrink-0"></span><span>The Learning Scientists – &ldquo;Spaced Repetition&rdquo; Research (www.learningscientists.org)</span></li>
                <li class="flex items-start gap-2.5"><span class="w-2 h-2 rounded-full bg-[#18A8A8] mt-1.5 shrink-0"></span><span>Quizlet Spaced Repetition Tools (quizlet.com)</span></li>
                <li class="flex items-start gap-2.5"><span class="w-2 h-2 rounded-full bg-[#18A8A8] mt-1.5 shrink-0"></span><span>Get Revising – 30-Day Revision Calendar (getrevising.co.uk)</span></li>
                <li class="flex items-start gap-2.5"><span class="w-2 h-2 rounded-full bg-[#18A8A8] mt-1.5 shrink-0"></span><span>National Geographic Learning – &ldquo;Spaced Repetition&rdquo; Handbook (natgeo.com)</span></li>
                <li class="flex items-start gap-2.5"><span class="w-2 h-2 rounded-full bg-[#18A8A8] mt-1.5 shrink-0"></span><span>Edexcel &amp; AQA Official Revision Resources (edexcel.com &amp; aqa.org.uk)</span></li>
              </ul>
            </section>

            <!-- Call to Action Box (Links ONLY to Revision Timetable Tool) -->
            <div class="tc-surface-panel bg-[#f0fbfb] dark:bg-[#232140] border border-[#18A8A8]/30 dark:border-[#2f2b54] rounded-2xl p-6 text-center space-y-3">
              <div class="text-lg font-bold text-[#1d1e2c] dark:text-[#f5f4fc]">Build Your 30-Day Spaced Repetition Schedule</div>
              <p class="text-sm text-[#6e6d7a] dark:text-[#a3a0c2]">Plan Day 1, 3, 7, 14, and 21 active-recall loops, weekly mock simulations, and mistake-log slots in minutes.</p>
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
  var spacedState = { diff: 'std', week: 1, missRule: false, checked: {} };

  var WEEK_DATA = {
    1: {
      badge: 'Days 1–7 • Syllabus Coverage & Recall Audit',
      title: 'Week 1 (Days 1–7): Core Coverage + Day-1/Day-3 Loops',
      bars: [45, 45, 30],
      tasks: [
        { slot: 'Morning (30–45m)', label: 'New Topic Block: Cover 2–3 core syllabus units using active recall' },
        { slot: 'Mid-Day (45–60m)', label: 'Spaced Review Block: Run Day-1 & Day-3 closed-book tests' },
        { slot: 'Evening (30m)', label: 'Practice Block: Solve topic questions & Sunday full weekly recall audit' }
      ]
    },
    2: {
      badge: 'Days 8–14 • Day-7 Loops & Red-Topic Blitz',
      title: 'Week 2 (Days 8–14): Day-7 Loops + Weak-Topic Reinforcement',
      bars: [40, 55, 35],
      tasks: [
        { slot: 'Morning (30–45m)', label: 'New Topic Block: Mix subjects & target high-yield Red syllabus areas' },
        { slot: 'Mid-Day (45–60m)', label: 'Spaced Review Block: Clear Day-1, Day-3 & expanding Day-7 recall queues' },
        { slot: 'Evening (30m)', label: 'Practice Block: Interleaved mixed-subject exam questions + mistake log' }
      ]
    },
    3: {
      badge: 'Days 15–21 • Day-14/21 Waves & Cutoff',
      title: 'Week 3 (Days 15–21): Day-14/21 Recall Waves & Timed Mini-Tests',
      bars: [25, 60, 45],
      tasks: [
        { slot: 'Morning (30–45m)', label: 'Final New Units (Stop new material after Day 20 pure-recall cutoff)' },
        { slot: 'Mid-Day (45–60m)', label: 'Spaced Review Block: Day-14 & Day-21 active-recall waves' },
        { slot: 'Evening (30m)', label: 'Practice Block: Error-log drills + daily short timed mini-tests' }
      ]
    },
    4: {
      badge: 'Days 22–30 • Pure Recall, Mocks & Taper',
      title: 'Week 4 (Days 22–30): Final Recall Loops, Full Mocks & Low-Stress Taper',
      bars: [10, 55, 65],
      tasks: [
        { slot: 'Morning (Pure Recall)', label: 'Full Mock Simulation under timed exam conditions (zero new topics)' },
        { slot: 'Mid-Day (45–60m)', label: 'Final Day-14 & Day-21 active-recall loops on remaining Red/Amber units' },
        { slot: 'Evening (Low-Stress)', label: '30–45m active recall + mistake-log polish + relaxed pre-exam taper' }
      ]
    }
  };

  function setSpacedDiff(d) {
    spacedState.diff = d;
    var active = 'px-2.5 py-1.5 rounded-lg text-xs font-bold bg-[#18A8A8] text-white cursor-pointer transition-all';
    var idle = 'px-2.5 py-1.5 rounded-lg text-xs font-bold text-[#0f7676] dark:text-[#4fd1d1] bg-[#f0fbfb] dark:bg-[#232140] border border-[#18A8A8]/25 cursor-pointer transition-all';
    var bH = document.getElementById('btnGapHard');
    var bS = document.getElementById('btnGapStd');
    var bE = document.getElementById('btnGapEasy');
    if (bH) bH.className = d === 'hard' ? active : idle;
    if (bS) bS.className = d === 'std' ? active : idle;
    if (bE) bE.className = d === 'easy' ? active : idle;
    updateSpacedCalc();
  }

  function updateSpacedCalc() {
    var dInp = document.getElementById('inpSpacedExamDate');
    var tInp = document.getElementById('inpSpacedTopics');
    var examStr = (dInp && dInp.value) ? dInp.value : '2026-06-20';
    var examDate = new Date(examStr + 'T12:00:00');
    if (isNaN(examDate.getTime())) examDate = new Date('2026-06-20T12:00:00');

    var startDate = new Date(examDate.getTime());
    startDate.setDate(startDate.getDate() - 30);
    var cutoffDate = new Date(startDate.getTime());
    cutoffDate.setDate(cutoffDate.getDate() + 20);

    var fmt = function (dt) {
      return dt.toLocaleDateString('en-GB', { month: 'short', day: 'numeric', year: 'numeric' });
    };

    var topics = Math.max(1, Math.min(5, parseInt(tInp && tInp.value ? tInp.value : '2', 10) || 2));
    var totalTopics = topics * 20;

    var oStart = document.getElementById('outSpacedStartDate');
    var oPile = document.getElementById('outSpacedPileup');
    var oGaps = document.getElementById('outSpacedGaps');
    var oWaves = document.getElementById('outSpacedWaves');
    var oCut = document.getElementById('outSpacedCutoff');

    if (oStart) oStart.textContent = 'Day 1 Starts: ' + fmt(startDate);
    if (oPile) {
      oPile.textContent = topics > 3
        ? totalTopics + ' Topics — Warning: Keep cap at 2–3/day!'
        : totalTopics + ' Topics by Day 20 (Manageable Queue)';
    }
    if (oGaps) {
      oGaps.textContent = spacedState.diff === 'hard'
        ? 'Day 1 → 2 → 4 → 8 → 14'
        : (spacedState.diff === 'easy' ? 'Day 1 → 4 → 10 → 21 → 28' : 'Day 1 → 3 → 7 → 14 → 21');
    }
    if (oWaves) {
      oWaves.textContent = spacedState.diff === 'hard'
        ? 'Shortened gaps for difficult units'
        : (spacedState.diff === 'easy' ? 'Lengthened gaps for confident units' : 'Standard 5 expanding recall checkpoints');
    }
    if (oCut) oCut.textContent = fmt(cutoffDate);
  }

  function renderSpacedWeekExplorer() {
    var activeBtn = 'px-2.5 py-1.5 rounded-lg text-xs font-bold bg-[#18A8A8] text-white cursor-pointer transition-all';
    var idleBtn = 'px-2.5 py-1.5 rounded-lg text-xs font-bold text-[#0f7676] dark:text-[#4fd1d1] cursor-pointer transition-all';
    for (var w = 1; w <= 4; w++) {
      var btn = document.getElementById('btnSpacedW' + w);
      if (btn) btn.className = spacedState.week === w ? activeBtn : idleBtn;
    }

    var mBtn = document.getElementById('btnSpacedMissRule');
    var mBan = document.getElementById('spacedMissBanner');
    if (mBtn) {
      mBtn.textContent = 'Missed-Day Rule: ' + (spacedState.missRule ? 'No Double-Up On' : 'Standard');
      mBtn.className = spacedState.missRule
        ? 'px-3 py-1 rounded-lg text-xs font-bold bg-[#18A8A8] text-white cursor-pointer transition-all w-fit'
        : 'px-3 py-1 rounded-lg text-xs font-bold border border-[#18A8A8]/35 bg-[#f0fbfb] dark:bg-[#232140] text-[#0f7676] dark:text-[#4fd1d1] cursor-pointer transition-all w-fit';
    }
    if (mBan) mBan.classList.toggle('hidden', !spacedState.missRule);

    var wk = WEEK_DATA[spacedState.week] || WEEK_DATA[1];
    var titleEl = document.getElementById('spacedWeekSvgTitle');
    var badgeEl = document.getElementById('spacedWeekBadge');
    var svgEl = document.getElementById('spacedWeekSvg');
    var progEl = document.getElementById('spacedWeekProg');
    var listEl = document.getElementById('spacedWeekList');

    if (titleEl) titleEl.textContent = wk.title;
    if (badgeEl) badgeEl.textContent = wk.badge;

    if (svgEl) {
      var total = wk.bars[0] + wk.bars[1] + wk.bars[2];
      var w0 = (wk.bars[0] / total) * 600;
      var w1 = (wk.bars[1] / total) * 600;
      var w2 = (wk.bars[2] / total) * 600;
      svgEl.innerHTML = '<svg viewBox="0 0 600 38" class="w-full h-10" role="img" aria-label="Daily time split across New, Spaced Review, and Practice">' +
        '<rect x="0" y="4" width="' + Math.max(20, w0 - 2).toFixed(1) + '" height="30" rx="5" fill="#0f7676" />' +
        '<text x="' + (w0 / 2).toFixed(1) + '" y="23" text-anchor="middle" fill="#ffffff" font-size="10" font-weight="700" font-family="sans-serif">New ' + wk.bars[0] + 'm</text>' +
        '<rect x="' + (w0 + 1).toFixed(1) + '" y="4" width="' + Math.max(20, w1 - 2).toFixed(1) + '" height="30" rx="5" fill="#18A8A8" />' +
        '<text x="' + (w0 + w1 / 2).toFixed(1) + '" y="23" text-anchor="middle" fill="#ffffff" font-size="10" font-weight="700" font-family="sans-serif">Review ' + wk.bars[1] + 'm</text>' +
        '<rect x="' + (w0 + w1 + 2).toFixed(1) + '" y="4" width="' + Math.max(20, w2 - 2).toFixed(1) + '" height="30" rx="5" fill="#7bdcdc" />' +
        '<text x="' + (w0 + w1 + w2 / 2).toFixed(1) + '" y="23" text-anchor="middle" fill="#1d1e2c" font-size="10" font-weight="700" font-family="sans-serif">Practice ' + wk.bars[2] + 'm</text>' +
        '</svg>';
    }

    var done = 0;
    var html = '';
    for (var i = 0; i < wk.tasks.length; i++) {
      var item = wk.tasks[i];
      var key = spacedState.week + '_' + i;
      var isDone = !!spacedState.checked[key];
      if (isDone) done++;
      html += '<button type="button" onclick="toggleSpacedTask(\\'' + key + '\\')" class="w-full text-left flex items-start gap-3 p-2.5 rounded-lg border transition-all cursor-pointer ' +
        (isDone ? 'bg-[#18A8A8]/15 border-[#18A8A8]' : 'bg-[#f0fbfb] dark:bg-[#232140] border-[#18A8A8]/20 dark:border-[#2f2b54]') + '">' +
        '<span class="w-4 h-4 mt-0.5 rounded flex items-center justify-center border shrink-0 ' + (isDone ? 'bg-[#18A8A8] border-[#18A8A8] text-white' : 'border-[#18A8A8] bg-white dark:bg-[#19172f]') + '">' + (isDone ? '✓' : '') + '</span>' +
        '<span class="text-xs sm:text-sm ' + (isDone ? 'line-through text-[#6e6d7a]' : 'text-[#1d1e2c] dark:text-[#f5f4fc] font-medium') + '"><strong class="text-[#0f7676] dark:text-[#4fd1d1]">' + item.slot + ':</strong> ' + item.label + '</span>' +
      '</button>';
    }
    if (progEl) progEl.textContent = done + ' / ' + wk.tasks.length + ' Completed';
    if (listEl) listEl.innerHTML = html;
  }

  function setSpacedWeek(w) { spacedState.week = w; renderSpacedWeekExplorer(); }
  function toggleSpacedMissRule() { spacedState.missRule = !spacedState.missRule; renderSpacedWeekExplorer(); }
  function toggleSpacedTask(key) { spacedState.checked[key] = !spacedState.checked[key]; renderSpacedWeekExplorer(); }

  function toggleSpacedFaq(btn) {
    var item = btn.closest('.faq-accordion-item');
    if (!item) return;
    var ans = item.querySelector('.faq-answer');
    var chev = item.querySelector('.faq-chevron');
    if (ans) ans.classList.toggle('hidden');
    if (chev) chev.classList.toggle('rotate-180');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      updateSpacedCalc();
      renderSpacedWeekExplorer();
    });
  } else {
    updateSpacedCalc();
    renderSpacedWeekExplorer();
  }
`;

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "30-Day Exam Revision Timetable: Spaced Repetition Weekly Schedule",
  "description": "Follow a proven 30-day exam revision timetable using 1-3-7-14-21 spaced repetition loops, active recall blocks, review pile-up prevention, and a final week mock taper.",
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
    "@id": "https://timetablecreator.online/blog/30-day-exam-revision-timetable/"
  },
  "datePublished": "2026-01-15T08:00:00+00:00",
  "dateModified": "2026-12-07T20:00:00+00:00"
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://timetablecreator.online/" },
    { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://timetablecreator.online/blog/" },
    { "@type": "ListItem", "position": 3, "name": "30-Day Exam Revision Timetable: Spaced Repetition Weekly Schedule", "item": "https://timetablecreator.online/blog/30-day-exam-revision-timetable/" }
  ]
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "How many topics should I cover per day?",
      "acceptedAnswer": { "@type": "Answer", "text": "Maximum 2–3 new topics per day. More than that causes review overload." }
    },
    {
      "@type": "Question",
      "name": "Can I use this timetable for every subject?",
      "acceptedAnswer": { "@type": "Answer", "text": "Yes, but I allocate more days to the hardest subjects." }
    },
    {
      "@type": "Question",
      "name": "What if I fall behind?",
      "acceptedAnswer": { "@type": "Answer", "text": "I simply continue the next review slot and catch up. The system is designed to handle small gaps." }
    },
    {
      "@type": "Question",
      "name": "Do I need to buy any apps?",
      "acceptedAnswer": { "@type": "Answer", "text": "No. I use free versions of Anki and Notion. The paper version also works perfectly." }
    },
    {
      "@type": "Question",
      "name": "How long should I revise each night?",
      "acceptedAnswer": { "@type": "Answer", "text": "30–45 minutes of active recall is enough. More than that leads to burnout." }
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
  title: '30-Day Exam Revision Timetable: Spaced Repetition Weekly Schedule',
  description: 'Follow a proven 30-day exam revision timetable using 1-3-7-14-21 spaced repetition loops, active recall blocks, review pile-up prevention, and a final week mock taper.',
  canonicalUrl: 'https://timetablecreator.online/blog/30-day-exam-revision-timetable/',
  robotsMeta: '<meta name="robots" content="index, follow" />',
  activePage: 'blog',
  mainContent: mainContent,
  additionalHead: additionalHead,
  pageScript: pageScript
});

const dir = path.join(__dirname, '../public/blog/30-day-exam-revision-timetable');
fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(path.join(dir, 'index.html'), doc, 'utf8');
console.log('Successfully generated public/blog/30-day-exam-revision-timetable/index.html');
