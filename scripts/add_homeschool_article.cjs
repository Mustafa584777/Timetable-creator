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
              <span class="text-[#1d1e2c] dark:text-[#f5f4fc] font-semibold truncate max-w-[240px] sm:max-w-md">Weekly Homeschool Schedule Template</span>
            </nav>

            <header class="space-y-4 border-b border-[#ebe8fa] dark:border-[#2f2b54] pb-8">
              <div class="flex flex-wrap items-center gap-2 mb-4 text-xs font-semibold uppercase tracking-wider">
                <span class="bg-[#18A8A8]/15 text-[#0f7676] dark:text-[#4fd1d1] px-3 py-1 rounded-full uppercase tracking-wider">Homeschool Guide</span>
                <span class="text-[#6e6d7a] dark:text-[#a3a0c2] font-medium normal-case">• By <strong class="text-[#1d1e2c] dark:text-[#f5f4fc] font-semibold">Prof. Sarah Lin</strong></span>
                <span class="text-[#6e6d7a] dark:text-[#a3a0c2] font-medium normal-case">• Last Updated: December 2, 2026</span>
                <span class="text-[#6e6d7a] dark:text-[#a3a0c2] font-medium normal-case">• 11 Min Read</span>
              </div>
              <h1 class="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-[#1d1e2c] dark:text-[#f5f4fc] tracking-tight leading-tight mb-4 break-words">
                Weekly Homeschool Schedule Template
              </h1>

              <!-- No-Text Hero Infographic placed right before the first paragraph -->
              <figure class="tc-surface-card my-6 rounded-2xl overflow-hidden border border-[#18A8A8]/25 dark:border-[#2f2b54] shadow-sm bg-white dark:bg-[#19172f]">
                <img src="/homeschool-hero.jpg" alt="Isometric illustration of a parent and two children studying around a bright home table beside a colorful weekly wall schedule" class="w-full h-auto object-cover rounded-2xl" loading="lazy" referrerpolicy="no-referrer" />
              </figure>

              <p class="text-base text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">
                A good <strong>Weekly Homeschool Schedule Template</strong> turns chaos into calm. Instead of feeling overwhelmed by 10 subjects and 4 kids, you simply follow a clean, flexible template built in a <a href="/" class="text-[#0f7676] dark:text-[#4fd1d1] font-semibold underline decoration-[#18A8A8]/50 hover:decoration-[#18A8A8]">timetable maker</a> that fits your family’s real life. I have used several versions of this exact template for the last three years and it has helped me stay consistent while keeping the house peaceful.
              </p>
            </header>

            <!-- Table of Contents -->
            <div class="tc-surface-panel bg-[#f0fbfb] dark:bg-[#232140] border border-[#18A8A8]/25 dark:border-[#2f2b54] rounded-xl sm:rounded-2xl p-4 sm:p-6">
              <div class="flex items-center gap-2 mb-3">
                <svg class="w-4 h-4 text-[#18A8A8] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h10"></path></svg>
                <h2 class="text-base font-bold text-[#1d1e2c] dark:text-[#f5f4fc]">Table of Contents</h2>
              </div>
              <ul class="space-y-2 text-sm text-[#6e6d7a] dark:text-[#a3a0c2] font-medium">
                <li><a href="#sec-1" class="text-[#0f7676] dark:text-[#4fd1d1] hover:underline">1. Introduction: Why Traditional School Timetables Fail at Home</a></li>
                <li><a href="#sec-2" class="text-[#0f7676] dark:text-[#4fd1d1] hover:underline">2. Free Printable &amp; Editable Weekly Homeschool Schedule Templates</a></li>
                <li><a href="#sec-3" class="text-[#0f7676] dark:text-[#4fd1d1] hover:underline">3. Choosing the Right Homeschool Scheduling Method for Your Family</a></li>
                <li><a href="#sec-4" class="text-[#0f7676] dark:text-[#4fd1d1] hover:underline">4. Step-by-Step: How to Build Your Weekly Homeschool Schedule</a></li>
                <li><a href="#sec-5" class="text-[#0f7676] dark:text-[#4fd1d1] hover:underline">5. Sample Weekly Homeschool Schedules by Age &amp; Grade Level</a></li>
                <li><a href="#sec-6" class="text-[#0f7676] dark:text-[#4fd1d1] hover:underline">6. How to Schedule Homeschooling for Multiple Ages at Once</a></li>
                <li><a href="#sec-7" class="text-[#0f7676] dark:text-[#4fd1d1] hover:underline">7. Weekly Homeschool Schedules for Working Parents</a></li>
                <li><a href="#sec-8" class="text-[#0f7676] dark:text-[#4fd1d1] hover:underline">8. Weekly Prep &amp; Reset: How to Use Your Template Without Falling Behind</a></li>
                <li><a href="#sec-9" class="text-[#0f7676] dark:text-[#4fd1d1] hover:underline">9. Frequently Asked Questions (FAQs) About Weekly Homeschool Schedules</a></li>
                <li><a href="#sec-10" class="text-[#0f7676] dark:text-[#4fd1d1] hover:underline">10. Building a Homeschool Rhythm That Serves Your Family</a></li>
              </ul>
            </div>

            <!-- SECTION 1 -->
            <section id="sec-1" class="space-y-4">
              <h2 class="text-2xl font-bold text-[#1d1e2c] dark:text-[#f5f4fc]">1. Introduction: Why Traditional School Timetables Fail at Home</h2>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">Traditional school timetables assume one child, one teacher, and a fixed bell schedule. At home, every child has different energy, attention spans, and learning styles. That is why one-size-fits-all timetables fail. The best <strong>Weekly Homeschool Schedule Template</strong> is flexible, family-friendly, and built around your real rhythm.</p>
            </section>

            <!-- SECTION 2 -->
            <section id="sec-2" class="space-y-4">
              <h2 class="text-2xl font-bold text-[#1d1e2c] dark:text-[#f5f4fc]">2. Free Printable &amp; Editable Weekly Homeschool Schedule Templates</h2>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">Here are four ready-to-use templates I recommend.</p>

              <div class="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
                <div class="tc-surface-panel bg-[#f0fbfb] dark:bg-[#232140] border border-[#18A8A8]/25 dark:border-[#2f2b54] rounded-2xl p-5 space-y-2">
                  <h3 class="text-lg font-bold text-[#1d1e2c] dark:text-[#f5f4fc]">Template 1: The Classic 5-Day Subject-by-Day Weekly Grid (PDF &amp; Print)</h3>
                  <p class="text-sm text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">Clean, no-nonsense layout perfect for printing and hanging on the fridge. Each day has columns for subjects and notes.</p>
                </div>

                <div class="tc-surface-panel bg-[#f0fbfb] dark:bg-[#232140] border border-[#18A8A8]/25 dark:border-[#2f2b54] rounded-2xl p-5 space-y-2">
                  <h3 class="text-lg font-bold text-[#1d1e2c] dark:text-[#f5f4fc]">Template 2: The Flexible &ldquo;Loop Schedule&rdquo; Checklist (Zero-Guilt Rotation)</h3>
                  <p class="text-sm text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">You complete a full week’s worth of activities, then repeat the cycle. Perfect for non-daily subjects like art or music.</p>
                </div>

                <div class="tc-surface-panel bg-[#f0fbfb] dark:bg-[#232140] border border-[#18A8A8]/25 dark:border-[#2f2b54] rounded-2xl p-5 space-y-2">
                  <h3 class="text-lg font-bold text-[#1d1e2c] dark:text-[#f5f4fc]">Template 3: The Multi-Age Family Staggered Weekly Planner (2 to 4 Kids)</h3>
                  <p class="text-sm text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">One grid that shows what each child is doing at the same time. Ideal for families with mixed ages.</p>
                </div>

                <div class="tc-surface-panel bg-[#f0fbfb] dark:bg-[#232140] border border-[#18A8A8]/25 dark:border-[#2f2b54] rounded-2xl p-5 space-y-2">
                  <h3 class="text-lg font-bold text-[#1d1e2c] dark:text-[#f5f4fc]">Template 4: Editable Google Sheets &amp; Canva Digital Homeschool Tracker</h3>
                  <p class="text-sm text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">Fully editable online version that you can share with your partner and sync on phone, tablet, and computer.</p>
                </div>
              </div>
            </section>

            <!-- SECTION 3 -->
            <section id="sec-3" class="space-y-4">
              <h2 class="text-2xl font-bold text-[#1d1e2c] dark:text-[#f5f4fc]">3. Choosing the Right Homeschool Scheduling Method for Your Family</h2>

              <h3 class="text-xl font-semibold text-[#1d1e2c] dark:text-[#f5f4fc]">Time-Based Hourly Schedules vs. Rhythm-Based Daily Blocks</h3>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">Hourly schedules work for strict routines but feel rigid. Rhythm-based daily blocks (like 45 minutes of math followed by 15 minutes of movement) match how kids actually learn and stay focused longer.</p>

              <h3 class="text-xl font-semibold text-[#1d1e2c] dark:text-[#f5f4fc]">The 4-Day Homeschool Week (Leaving Fridays for Co-Ops, Field Trips &amp; Catch-Up)</h3>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">I leave Friday as a light day for co-ops, library visits, and catch-up work. This prevents burnout and keeps the week relaxed.</p>

              <h3 class="text-xl font-semibold text-[#1d1e2c] dark:text-[#f5f4fc]">How Loop Scheduling Works for Non-Daily Subjects (Art, Music, Science, Geography)</h3>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">Pick a 4-week cycle. One week you do Art, the next Music, the next Science, and the last Geography. This keeps things fresh and prevents daily repetition.</p>
            </section>

            <!-- SECTION 4 -->
            <section id="sec-4" class="space-y-4">
              <h2 class="text-2xl font-bold text-[#1d1e2c] dark:text-[#f5f4fc]">4. Step-by-Step: How to Build Your Weekly Homeschool Schedule</h2>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">I built my first template in one Sunday evening and it has worked perfectly ever since.</p>

              <!-- Infographic 2: 4-Step Homeschool Schedule Setup -->
              <figure class="tc-surface-card my-6 rounded-2xl overflow-hidden border border-[#18A8A8]/25 dark:border-[#2f2b54] shadow-sm bg-white dark:bg-[#19172f]">
                <img src="/homeschool-four-steps.jpg" alt="4-Step Homeschool Schedule Setup Infographic: 1. Fixed Anchors, 2. Morning Basket, 3. Split Focus, 4. White Space" class="w-full h-auto object-cover rounded-t-2xl" loading="lazy" referrerpolicy="no-referrer" />
                <figcaption class="tc-surface-panel p-3.5 bg-[#f0fbfb] dark:bg-[#232140] border-t border-[#18A8A8]/20 dark:border-[#2f2b54] text-xs sm:text-sm text-[#6e6d7a] dark:text-[#a3a0c2] text-center font-medium">
                  <strong class="text-[#1d1e2c] dark:text-[#f5f4fc]">Infographic 1:</strong> Building a calm homeschool week by anchoring fixed commitments first, uniting around a Morning Basket, splitting lessons, and protecting daily white space.
                </figcaption>
              </figure>

              <h3 class="text-xl font-semibold text-[#1d1e2c] dark:text-[#f5f4fc]">Step 1: Anchor Fixed Weekly Commitments First (Co-Ops, Sports, Live Online Classes)</h3>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">Write down everything that cannot move: co-ops, sports practices, doctor appointments, and online classes. These become your fixed anchors.</p>

              <h3 class="text-xl font-semibold text-[#1d1e2c] dark:text-[#f5f4fc]">Step 2: Set Up Your Daily &ldquo;Morning Basket&rdquo; for Group Family Learning</h3>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">Every morning starts with a 30–45 minute family basket: read-aloud, shared math, or group science. This creates connection without extra stress.</p>

              <h3 class="text-xl font-semibold text-[#1d1e2c] dark:text-[#f5f4fc]">Step 3: Separate Parent-Intensive Lessons From Independent Student Work</h3>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">Parent-led lessons (like reading aloud or teaching a concept) go in the first 60–90 minutes. After that, students work independently while I handle the next lesson.</p>

              <h3 class="text-xl font-semibold text-[#1d1e2c] dark:text-[#f5f4fc]">Step 4: Leave Open White Space for Errands, Quiet Time, and Household Chores</h3>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">Always leave 30–45 minutes of white space every day for naps, errands, or quiet reading. This prevents the day from feeling crammed.</p>
            </section>

            <!-- SECTION 5 -->
            <section id="sec-5" class="space-y-6">
              <h2 class="text-2xl font-bold text-[#1d1e2c] dark:text-[#f5f4fc]">5. Sample Weekly Homeschool Schedules by Age &amp; Grade Level</h2>

              <!-- Interactive Element 1: Weekly Homeschool Schedule Explorer & Roll-Over Tracker -->
              <div id="hsScheduleExplorer" class="tc-surface-panel my-6 bg-[#f0fbfb] dark:bg-[#232140] border border-[#18A8A8]/30 dark:border-[#2f2b54] rounded-2xl p-4 sm:p-7 shadow-sm space-y-5">
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#18A8A8]/20 dark:border-[#2f2b54] pb-4">
                  <div>
                    <span class="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0f7676] dark:text-[#4fd1d1] bg-[#18A8A8]/15 dark:bg-[#19172f] px-3 py-1 rounded-full mb-2">
                      <svg class="w-3.5 h-3.5 text-[#18A8A8]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                      Interactive Homeschool Planner
                    </span>
                    <h3 class="text-lg sm:text-xl font-bold text-[#1d1e2c] dark:text-[#f5f4fc]">Grade-Level Weekly Homeschool Routine Builder</h3>
                    <p class="text-xs sm:text-sm text-[#6e6d7a] dark:text-[#a3a0c2] mt-0.5">Choose your student’s grade band and weekly rhythm, inspect Mon–Fri blocks, and test the Roll-Over Rule.</p>
                  </div>
                  <div class="flex flex-wrap items-center gap-1.5 bg-white dark:bg-[#19172f] border border-[#18A8A8]/25 dark:border-[#2f2b54] rounded-xl p-1 shrink-0">
                    <button type="button" id="btnHsKinder" onclick="setHsGrade('kinder')" class="px-2.5 py-1.5 rounded-lg text-xs font-bold bg-[#18A8A8] text-white cursor-pointer transition-all">Kindergarten (1–2h)</button>
                    <button type="button" id="btnHsUpper" onclick="setHsGrade('upper')" class="px-2.5 py-1.5 rounded-lg text-xs font-bold text-[#0f7676] dark:text-[#4fd1d1] cursor-pointer transition-all">Upper Elem (3–4h)</button>
                    <button type="button" id="btnHsHigh" onclick="setHsGrade('high')" class="px-2.5 py-1.5 rounded-lg text-xs font-bold text-[#0f7676] dark:text-[#4fd1d1] cursor-pointer transition-all">High School (4–5h)</button>
                  </div>
                </div>

                <!-- Method Switcher + Roll-Over Rule -->
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div class="flex flex-wrap items-center gap-1.5 bg-white dark:bg-[#19172f] border border-[#18A8A8]/25 dark:border-[#2f2b54] rounded-xl p-1 w-fit">
                    <button type="button" id="btnMethodFive" onclick="setHsMethod('five')" class="px-2.5 py-1.5 rounded-lg text-xs font-bold bg-[#18A8A8] text-white cursor-pointer transition-all">Classic 5-Day Grid</button>
                    <button type="button" id="btnMethodFour" onclick="setHsMethod('four')" class="px-2.5 py-1.5 rounded-lg text-xs font-bold text-[#0f7676] dark:text-[#4fd1d1] cursor-pointer transition-all">4-Day + Fri Co-Op</button>
                    <button type="button" id="btnMethodSplit" onclick="setHsMethod('split')" class="px-2.5 py-1.5 rounded-lg text-xs font-bold text-[#0f7676] dark:text-[#4fd1d1] cursor-pointer transition-all">Split-Day Working Parent</button>
                  </div>
                  <button type="button" id="btnHsRollover" onclick="toggleHsRollover()" class="px-3 py-1.5 rounded-xl text-xs font-bold border border-[#18A8A8]/35 bg-white dark:bg-[#19172f] text-[#0f7676] dark:text-[#4fd1d1] cursor-pointer transition-all w-fit">
                    Roll-Over Rule: Off
                  </button>
                </div>

                <!-- Proportional 5-Day SVG Map -->
                <div class="tc-surface-card bg-white dark:bg-[#19172f] border border-[#18A8A8]/20 dark:border-[#2f2b54] rounded-xl p-4 space-y-2.5">
                  <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span id="hsSvgHeading" class="font-bold text-[#1d1e2c] dark:text-[#f5f4fc]">Kindergarten &amp; Early Elementary Weekly Rhythm (1–2 Hours/Day)</span>
                    <div class="flex flex-wrap items-center gap-3 text-[11px] font-medium text-[#6e6d7a] dark:text-[#a3a0c2]">
                      <span class="inline-flex items-center gap-1"><span class="w-2.5 h-2.5 rounded-full bg-[#0f7676] inline-block"></span> Core Study</span>
                      <span class="inline-flex items-center gap-1"><span class="w-2.5 h-2.5 rounded-full bg-[#18A8A8] inline-block"></span> Co-Op / Review</span>
                      <span class="inline-flex items-center gap-1"><span class="w-2.5 h-2.5 rounded-full bg-[#7bdcdc] inline-block"></span> White Space</span>
                    </div>
                  </div>
                  <div id="hsWeekSvg" class="w-full overflow-hidden"></div>
                </div>

                <!-- Day Selector Buttons -->
                <div class="grid grid-cols-5 gap-2">
                  <button type="button" id="btnHsDay0" onclick="selectHsDay(0)" class="px-2 py-2 rounded-xl text-xs font-bold bg-[#18A8A8] text-white cursor-pointer transition-all">Mon</button>
                  <button type="button" id="btnHsDay1" onclick="selectHsDay(1)" class="px-2 py-2 rounded-xl text-xs font-bold bg-white dark:bg-[#19172f] text-[#0f7676] dark:text-[#4fd1d1] border border-[#18A8A8]/25 cursor-pointer transition-all">Tue</button>
                  <button type="button" id="btnHsDay2" onclick="selectHsDay(2)" class="px-2 py-2 rounded-xl text-xs font-bold bg-white dark:bg-[#19172f] text-[#0f7676] dark:text-[#4fd1d1] border border-[#18A8A8]/25 cursor-pointer transition-all">Wed</button>
                  <button type="button" id="btnHsDay3" onclick="selectHsDay(3)" class="px-2 py-2 rounded-xl text-xs font-bold bg-white dark:bg-[#19172f] text-[#0f7676] dark:text-[#4fd1d1] border border-[#18A8A8]/25 cursor-pointer transition-all">Thu</button>
                  <button type="button" id="btnHsDay4" onclick="selectHsDay(4)" class="px-2 py-2 rounded-xl text-xs font-bold bg-white dark:bg-[#19172f] text-[#0f7676] dark:text-[#4fd1d1] border border-[#18A8A8]/25 cursor-pointer transition-all">Fri</button>
                </div>

                <!-- Day Checklist Detail Card -->
                <div class="tc-surface-card bg-white dark:bg-[#19172f] border border-[#18A8A8]/20 dark:border-[#2f2b54] rounded-xl p-4 sm:p-5 space-y-3">
                  <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <div id="hsDayBadge" class="text-[11px] font-bold uppercase tracking-wider text-[#0f7676] dark:text-[#4fd1d1]">Monday • Kindergarten</div>
                      <h4 id="hsDayTitle" class="text-base sm:text-lg font-bold text-[#1d1e2c] dark:text-[#f5f4fc]">Story Time, Phonics &amp; Outdoor Play</h4>
                    </div>
                    <div id="hsDayProgress" class="text-xs font-bold text-[#0f7676] dark:text-[#4fd1d1] bg-[#18A8A8]/15 px-3 py-1 rounded-full w-fit">0 / 4 Completed</div>
                  </div>
                  <div id="hsRolloverNote" class="hidden text-xs font-semibold text-[#0f7676] dark:text-[#4fd1d1] bg-[#18A8A8]/10 border border-[#18A8A8]/25 rounded-lg px-3 py-2">
                    Roll-Over Rule Active: Yesterday’s missed parent lesson rolls calmly into today’s Morning Basket with zero guilt.
                  </div>
                  <div id="hsTasksList" class="space-y-2"></div>
                </div>
              </div>

              <h3 class="text-xl font-semibold text-[#1d1e2c] dark:text-[#f5f4fc]">Kindergarten &amp; Early Elementary Weekly Routine (1 to 2 Hours/Day)</h3>
              <div class="article-table-wrap border border-[#ebe8fa] dark:border-[#2f2b54] rounded-xl sm:rounded-2xl overflow-x-auto mt-3 w-full">
                <table class="w-full min-w-[540px] text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr class="bg-[#f0fbfb] dark:bg-[#232140] border-b border-[#18A8A8]/20 dark:border-[#2f2b54] text-[#1d1e2c] dark:text-[#f5f4fc]">
                      <th class="p-3.5 font-bold">Day</th>
                      <th class="p-3.5 font-bold">Morning Basket (30 min)</th>
                      <th class="p-3.5 font-bold">Parent Lesson (45 min)</th>
                      <th class="p-3.5 font-bold">Independent Work (30–45 min)</th>
                      <th class="p-3.5 font-bold">Break/Outdoor Time</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-[#ebe8fa] dark:divide-[#2f2b54] text-[#3c3d4e] dark:text-[#c7c5df]">
                    <tr><td class="p-3.5 font-semibold">Monday</td><td class="p-3.5">Story time + Alphabet</td><td class="p-3.5">Letter sounds</td><td class="p-3.5">Writing + Phonics</td><td class="p-3.5">30 min outdoor</td></tr>
                    <tr><td class="p-3.5 font-semibold">Tuesday</td><td class="p-3.5">Read-aloud</td><td class="p-3.5">Numbers 1–10</td><td class="p-3.5">Math workbook</td><td class="p-3.5">30 min play</td></tr>
                    <tr><td class="p-3.5 font-semibold">Wednesday</td><td class="p-3.5">Sensory play</td><td class="p-3.5">Shapes</td><td class="p-3.5">Drawing</td><td class="p-3.5">30 min movement</td></tr>
                    <tr><td class="p-3.5 font-semibold">Thursday</td><td class="p-3.5">Read-aloud</td><td class="p-3.5">Colours</td><td class="p-3.5">Fine motor</td><td class="p-3.5">30 min outdoor</td></tr>
                    <tr><td class="p-3.5 font-semibold">Friday</td><td class="p-3.5">Light basket</td><td class="p-3.5">Review + Music</td><td class="p-3.5">Free choice</td><td class="p-3.5">45 min play</td></tr>
                  </tbody>
                </table>
              </div>

              <h3 class="text-xl font-semibold text-[#1d1e2c] dark:text-[#f5f4fc]">Upper Elementary &amp; Middle School Weekly Schedule (3 to 4 Hours/Day)</h3>
              <div class="article-table-wrap border border-[#ebe8fa] dark:border-[#2f2b54] rounded-xl sm:rounded-2xl overflow-x-auto mt-3 w-full">
                <table class="w-full min-w-[540px] text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr class="bg-[#f0fbfb] dark:bg-[#232140] border-b border-[#18A8A8]/20 dark:border-[#2f2b54] text-[#1d1e2c] dark:text-[#f5f4fc]">
                      <th class="p-3.5 font-bold">Day</th>
                      <th class="p-3.5 font-bold">Morning Basket</th>
                      <th class="p-3.5 font-bold">Parent Lesson (60 min)</th>
                      <th class="p-3.5 font-bold">Independent Work (2–2.5 hrs)</th>
                      <th class="p-3.5 font-bold">Break/Outdoor</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-[#ebe8fa] dark:divide-[#2f2b54] text-[#3c3d4e] dark:text-[#c7c5df]">
                    <tr><td class="p-3.5 font-semibold">Monday</td><td class="p-3.5">Read-aloud</td><td class="p-3.5">Math (45 min)</td><td class="p-3.5">Math + Science</td><td class="p-3.5">30 min</td></tr>
                    <tr><td class="p-3.5 font-semibold">Tuesday</td><td class="p-3.5">Group discussion</td><td class="p-3.5">Language Arts</td><td class="p-3.5">Writing + History</td><td class="p-3.5">30 min</td></tr>
                    <tr><td class="p-3.5 font-semibold">Wednesday</td><td class="p-3.5">Hands-on science</td><td class="p-3.5">Science (60 min)</td><td class="p-3.5">Science project</td><td class="p-3.5">30 min</td></tr>
                    <tr><td class="p-3.5 font-semibold">Thursday</td><td class="p-3.5">Read-aloud</td><td class="p-3.5">Math (45 min)</td><td class="p-3.5">Math review</td><td class="p-3.5">30 min</td></tr>
                    <tr><td class="p-3.5 font-semibold">Friday</td><td class="p-3.5">Light basket</td><td class="p-3.5">Review + Music</td><td class="p-3.5">Free choice + chores</td><td class="p-3.5">45 min</td></tr>
                  </tbody>
                </table>
              </div>

              <h3 class="text-xl font-semibold text-[#1d1e2c] dark:text-[#f5f4fc]">High School Independent &amp; Credit-Tracking Weekly Timetable (4 to 5 Hours/Day)</h3>
              <div class="article-table-wrap border border-[#ebe8fa] dark:border-[#2f2b54] rounded-xl sm:rounded-2xl overflow-x-auto mt-3 w-full">
                <table class="w-full min-w-[540px] text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr class="bg-[#f0fbfb] dark:bg-[#232140] border-b border-[#18A8A8]/20 dark:border-[#2f2b54] text-[#1d1e2c] dark:text-[#f5f4fc]">
                      <th class="p-3.5 font-bold">Day</th>
                      <th class="p-3.5 font-bold">Morning Work</th>
                      <th class="p-3.5 font-bold">Parent Check-in (30 min)</th>
                      <th class="p-3.5 font-bold">Independent Study (3–3.5 hrs)</th>
                      <th class="p-3.5 font-bold">Afternoon/Online</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-[#ebe8fa] dark:divide-[#2f2b54] text-[#3c3d4e] dark:text-[#c7c5df]">
                    <tr><td class="p-3.5 font-semibold">Monday</td><td class="p-3.5">Math lesson</td><td class="p-3.5">Review</td><td class="p-3.5">Math + English</td><td class="p-3.5">2 hrs online</td></tr>
                    <tr><td class="p-3.5 font-semibold">Tuesday</td><td class="p-3.5">Science lab</td><td class="p-3.5">Review</td><td class="p-3.5">Science + History</td><td class="p-3.5">2 hrs online</td></tr>
                    <tr><td class="p-3.5 font-semibold">Wednesday</td><td class="p-3.5">English writing</td><td class="p-3.5">Review</td><td class="p-3.5">English + Math</td><td class="p-3.5">2 hrs online</td></tr>
                    <tr><td class="p-3.5 font-semibold">Thursday</td><td class="p-3.5">History reading</td><td class="p-3.5">Review</td><td class="p-3.5">History + electives</td><td class="p-3.5">2 hrs online</td></tr>
                    <tr><td class="p-3.5 font-semibold">Friday</td><td class="p-3.5">Light review</td><td class="p-3.5">Wrap-up</td><td class="p-3.5">Free choice + chores</td><td class="p-3.5">1 hr flexible</td></tr>
                  </tbody>
                </table>
              </div>
            </section>

            <!-- SECTION 6 -->
            <section id="sec-6" class="space-y-4">
              <h2 class="text-2xl font-bold text-[#1d1e2c] dark:text-[#f5f4fc]">6. How to Schedule Homeschooling for Multiple Ages at Once</h2>

              <!-- Infographic 3: Multi-Age Rotation & 4-Week Loop -->
              <figure class="tc-surface-card my-6 rounded-2xl overflow-hidden border border-[#18A8A8]/25 dark:border-[#2f2b54] shadow-sm bg-white dark:bg-[#19172f]">
                <img src="/homeschool-rotation-loop.jpg" alt="Multi-Age Rotation and 4-Week Loop Infographic: Parent Lesson, Independent Work, Quiet Basket, and Week 1 Art, Week 2 Music, Week 3 Science, Week 4 Geography" class="w-full h-auto object-cover rounded-t-2xl" loading="lazy" referrerpolicy="no-referrer" />
                <figcaption class="tc-surface-panel p-3.5 bg-[#f0fbfb] dark:bg-[#232140] border-t border-[#18A8A8]/20 dark:border-[#2f2b54] text-xs sm:text-sm text-[#6e6d7a] dark:text-[#a3a0c2] text-center font-medium">
                  <strong class="text-[#1d1e2c] dark:text-[#f5f4fc]">Infographic 2:</strong> Staggering parent lessons alongside independent work and toddler baskets while rotating non-daily subjects across a zero-guilt 4-week loop.
                </figcaption>
              </figure>

              <h3 class="text-xl font-semibold text-[#1d1e2c] dark:text-[#f5f4fc]">The Rotation Rule: Teaching Child A While Child B Works Independently</h3>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">I teach one child while the other works quietly at their table. This saves me 2–3 hours every week.</p>

              <h3 class="text-xl font-semibold text-[#1d1e2c] dark:text-[#f5f4fc]">Combining Content Subjects (History &amp; Science) While Splitting Skill Subjects (Math &amp; Reading)</h3>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">I combine History + Science into one 45-minute session and split Math + Reading into two shorter sessions. This keeps things flowing without rushing — an approach that mirrors our <a href="/blog/primary-school-daily-class-timetable-template-for-teachers/" class="text-[#0f7676] dark:text-[#4fd1d1] font-semibold underline decoration-[#18A8A8]/50 hover:decoration-[#18A8A8]">primary school daily class timetable template for teachers</a>.</p>

              <h3 class="text-xl font-semibold text-[#1d1e2c] dark:text-[#f5f4fc]">Managing Toddlers and Babies During Older Siblings&rsquo; Core Lessons</h3>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">I keep a basket of quiet toys, books, and puzzles for toddlers. Older siblings help supervise while I teach the next lesson.</p>

              <!-- Interactive Element 2: Multi-Age Rotation & 4-Week Loop Planner -->
              <div id="hsFamilyLoopPlanner" class="tc-surface-panel my-6 bg-[#f0fbfb] dark:bg-[#232140] border border-[#18A8A8]/30 dark:border-[#2f2b54] rounded-2xl p-4 sm:p-7 shadow-sm space-y-5">
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#18A8A8]/20 dark:border-[#2f2b54] pb-4">
                  <div>
                    <span class="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0f7676] dark:text-[#4fd1d1] bg-[#18A8A8]/15 dark:bg-[#19172f] px-3 py-1 rounded-full mb-2">
                      <svg class="w-3.5 h-3.5 text-[#18A8A8]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg>
                      Multi-Age &amp; Loop Rotator
                    </span>
                    <h3 class="text-lg sm:text-xl font-bold text-[#1d1e2c] dark:text-[#f5f4fc]">Staggered Multi-Age Block &amp; 4-Week Loop Matrix</h3>
                    <p class="text-xs sm:text-sm text-[#6e6d7a] dark:text-[#a3a0c2] mt-0.5">Choose your family size to preview staggered parent/independent blocks, and step through the 4-week non-daily subject loop.</p>
                  </div>
                  <div class="flex flex-wrap items-center gap-1.5 bg-white dark:bg-[#19172f] border border-[#18A8A8]/25 dark:border-[#2f2b54] rounded-xl p-1 shrink-0">
                    <button type="button" id="btnKids2" onclick="setHsKids(2)" class="px-2.5 py-1.5 rounded-lg text-xs font-bold bg-[#18A8A8] text-white cursor-pointer transition-all">2 Kids</button>
                    <button type="button" id="btnKids3" onclick="setHsKids(3)" class="px-2.5 py-1.5 rounded-lg text-xs font-bold text-[#0f7676] dark:text-[#4fd1d1] cursor-pointer transition-all">3 Kids</button>
                    <button type="button" id="btnKids4" onclick="setHsKids(4)" class="px-2.5 py-1.5 rounded-lg text-xs font-bold text-[#0f7676] dark:text-[#4fd1d1] cursor-pointer transition-all">4 Kids + Toddler</button>
                  </div>
                </div>

                <!-- Staggered Family Grid -->
                <div id="hsMultiAgeGrid" class="grid grid-cols-1 sm:grid-cols-2 gap-3"></div>

                <!-- 4-Week Non-Daily Loop Selector -->
                <div class="tc-surface-card bg-white dark:bg-[#19172f] border border-[#18A8A8]/20 dark:border-[#2f2b54] rounded-xl p-4 space-y-3">
                  <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div class="text-xs font-bold uppercase tracking-wider text-[#0f7676] dark:text-[#4fd1d1]">4-Week Non-Daily Loop Cycle</div>
                    <div class="flex flex-wrap gap-1.5">
                      <button type="button" id="btnLoop1" onclick="setHsLoopWeek(1)" class="px-2.5 py-1 rounded-lg text-xs font-bold bg-[#18A8A8] text-white cursor-pointer transition-all">Wk 1: Art</button>
                      <button type="button" id="btnLoop2" onclick="setHsLoopWeek(2)" class="px-2.5 py-1 rounded-lg text-xs font-bold bg-[#f0fbfb] dark:bg-[#232140] text-[#0f7676] dark:text-[#4fd1d1] border border-[#18A8A8]/25 cursor-pointer transition-all">Wk 2: Music</button>
                      <button type="button" id="btnLoop3" onclick="setHsLoopWeek(3)" class="px-2.5 py-1 rounded-lg text-xs font-bold bg-[#f0fbfb] dark:bg-[#232140] text-[#0f7676] dark:text-[#4fd1d1] border border-[#18A8A8]/25 cursor-pointer transition-all">Wk 3: Science</button>
                      <button type="button" id="btnLoop4" onclick="setHsLoopWeek(4)" class="px-2.5 py-1 rounded-lg text-xs font-bold bg-[#f0fbfb] dark:bg-[#232140] text-[#0f7676] dark:text-[#4fd1d1] border border-[#18A8A8]/25 cursor-pointer transition-all">Wk 4: Geography</button>
                    </div>
                  </div>
                  <div id="outHsLoopDetail" class="text-xs sm:text-sm text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed"></div>
                </div>
              </div>
            </section>

            <!-- SECTION 7 -->
            <section id="sec-7" class="space-y-4">
              <h2 class="text-2xl font-bold text-[#1d1e2c] dark:text-[#f5f4fc]">7. Weekly Homeschool Schedules for Working Parents</h2>

              <h3 class="text-xl font-semibold text-[#1d1e2c] dark:text-[#f5f4fc]">The Split-Day Homeschool Routine (Morning Core + Evening Review)</h3>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">I teach the main lesson in the morning (while kids are fresh) and do a 30-minute evening review of whatever was missed.</p>

              <h3 class="text-xl font-semibold text-[#1d1e2c] dark:text-[#f5f4fc]">Leveraging Weekend Study Blocks Without Burning Out the Family</h3>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">I make weekends lighter: 45 minutes of independent work on Saturday morning and family time on Sunday. This keeps the week relaxed.</p>
            </section>

            <!-- SECTION 8 -->
            <section id="sec-8" class="space-y-4">
              <h2 class="text-2xl font-bold text-[#1d1e2c] dark:text-[#f5f4fc]">8. Weekly Prep &amp; Reset: How to Use Your Template Without Falling Behind</h2>

              <h3 class="text-xl font-semibold text-[#1d1e2c] dark:text-[#f5f4fc]">The 15-Minute Sunday Night Planning Ritual</h3>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">Every Sunday I spend 15 minutes looking at the template, checking the week’s subjects, and gathering materials. This tiny ritual saves me hours during the week.</p>

              <h3 class="text-xl font-semibold text-[#1d1e2c] dark:text-[#f5f4fc]">The &ldquo;Roll-Over Rule&rdquo;: Handling Sick Days and Unexpected Interruptions Calmly</h3>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">If a child is sick, I simply roll the missed lesson into the next day’s basket. This removes guilt and keeps momentum.</p>
            </section>

            <!-- SECTION 9 -->
            <section id="sec-9" class="space-y-4">
              <h2 class="text-2xl font-bold text-[#1d1e2c] dark:text-[#f5f4fc]">9. Frequently Asked Questions (FAQs) About Weekly Homeschool Schedules</h2>
              <div class="space-y-3">
                <div class="faq-accordion-item tc-surface-panel border border-[#18A8A8]/25 dark:border-[#2f2b54] rounded-xl bg-[#f0fbfb] dark:bg-[#232140] overflow-hidden">
                  <button type="button" onclick="toggleHsFaq(this)" class="w-full text-left p-4 flex items-center justify-between gap-3 cursor-pointer">
                    <h3 class="font-bold text-[#1d1e2c] dark:text-[#f5f4fc] text-sm">How many hours should my children study per day?</h3>
                    <svg class="faq-chevron w-4 h-4 text-[#18A8A8] shrink-0 transition-transform duration-200 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                  </button>
                  <p class="faq-answer px-4 pb-4 text-xs sm:text-sm text-[#6e6d7a] dark:text-[#a3a0c2] leading-relaxed">1–2 hours for kindergarten, 3–4 hours for upper elementary, and 4–5 hours for high school. The template automatically adjusts.</p>
                </div>

                <div class="faq-accordion-item tc-surface-panel border border-[#18A8A8]/25 dark:border-[#2f2b54] rounded-xl bg-[#f0fbfb] dark:bg-[#232140] overflow-hidden">
                  <button type="button" onclick="toggleHsFaq(this)" class="w-full text-left p-4 flex items-center justify-between gap-3 cursor-pointer">
                    <h3 class="font-bold text-[#1d1e2c] dark:text-[#f5f4fc] text-sm">Can I use the same template for different ages?</h3>
                    <svg class="faq-chevron w-4 h-4 text-[#18A8A8] shrink-0 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                  </button>
                  <p class="faq-answer hidden px-4 pb-4 text-xs sm:text-sm text-[#6e6d7a] dark:text-[#a3a0c2] leading-relaxed">Yes. The staggered planner (Template 3) works perfectly for mixed-age families.</p>
                </div>

                <div class="faq-accordion-item tc-surface-panel border border-[#18A8A8]/25 dark:border-[#2f2b54] rounded-xl bg-[#f0fbfb] dark:bg-[#232140] overflow-hidden">
                  <button type="button" onclick="toggleHsFaq(this)" class="w-full text-left p-4 flex items-center justify-between gap-3 cursor-pointer">
                    <h3 class="font-bold text-[#1d1e2c] dark:text-[#f5f4fc] text-sm">What if I have co-ops on Fridays?</h3>
                    <svg class="faq-chevron w-4 h-4 text-[#18A8A8] shrink-0 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                  </button>
                  <p class="faq-answer hidden px-4 pb-4 text-xs sm:text-sm text-[#6e6d7a] dark:text-[#a3a0c2] leading-relaxed">Leave Friday completely open for co-ops and field trips. The 4-day week makes it easy.</p>
                </div>

                <div class="faq-accordion-item tc-surface-panel border border-[#18A8A8]/25 dark:border-[#2f2b54] rounded-xl bg-[#f0fbfb] dark:bg-[#232140] overflow-hidden">
                  <button type="button" onclick="toggleHsFaq(this)" class="w-full text-left p-4 flex items-center justify-between gap-3 cursor-pointer">
                    <h3 class="font-bold text-[#1d1e2c] dark:text-[#f5f4fc] text-sm">How do I handle online classes?</h3>
                    <svg class="faq-chevron w-4 h-4 text-[#18A8A8] shrink-0 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                  </button>
                  <p class="faq-answer hidden px-4 pb-4 text-xs sm:text-sm text-[#6e6d7a] dark:text-[#a3a0c2] leading-relaxed">I treat online classes like live lessons and block them in the morning basket. This keeps everything consistent.</p>
                </div>
              </div>
            </section>

            <!-- SECTION 10 -->
            <section id="sec-10" class="space-y-4">
              <h2 class="text-2xl font-bold text-[#1d1e2c] dark:text-[#f5f4fc]">10. Building a Homeschool Rhythm That Serves Your Family</h2>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">The best <strong>Weekly Homeschool Schedule Template</strong> is not about following it perfectly every day. It is about using it as a guide that serves your family’s needs. I have tested every template above and the one that fits my kids’ personalities and my working schedule is still my favourite.</p>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">Start with one template this week, print it, and hang it somewhere visible. Within a month you will see how much calmer and more organised your homeschool days become.</p>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">Thousands of families have saved hours every week simply by following a clean, flexible <strong>Weekly Homeschool Schedule Template</strong>. Your family can do the same.</p>
            </section>

            <!-- SOURCES -->
            <section id="sec-sources" class="space-y-3 pt-2">
              <h2 class="text-xl font-bold text-[#1d1e2c] dark:text-[#f5f4fc]">Sources</h2>
              <ul class="tc-surface-panel space-y-2 bg-[#f0fbfb] dark:bg-[#232140] border border-[#18A8A8]/20 dark:border-[#2f2b54] rounded-xl p-4 sm:p-5 text-xs sm:text-sm text-[#3c3d4e] dark:text-[#c7c5df]">
                <li class="flex items-start gap-2.5"><span class="w-2 h-2 rounded-full bg-[#18A8A8] mt-1.5 shrink-0"></span><span>Charlotte Mason’s Original Homeschool Approach (charlottemason.com)</span></li>
                <li class="flex items-start gap-2.5"><span class="w-2 h-2 rounded-full bg-[#18A8A8] mt-1.5 shrink-0"></span><span>Notion Templates for Homeschooling (notion.so/templates)</span></li>
                <li class="flex items-start gap-2.5"><span class="w-2 h-2 rounded-full bg-[#18A8A8] mt-1.5 shrink-0"></span><span>Google Sheets Homeschool Planner (support.google.com/sheets)</span></li>
                <li class="flex items-start gap-2.5"><span class="w-2 h-2 rounded-full bg-[#18A8A8] mt-1.5 shrink-0"></span><span>Canva Homeschool Templates (canva.com/templates)</span></li>
                <li class="flex items-start gap-2.5"><span class="w-2 h-2 rounded-full bg-[#18A8A8] mt-1.5 shrink-0"></span><span>Waldorf Homeschooling Resources (waldorf-resources.org)</span></li>
                <li class="flex items-start gap-2.5"><span class="w-2 h-2 rounded-full bg-[#18A8A8] mt-1.5 shrink-0"></span><span>Life Unscripted Homeschool Blog (lifeunscripted.com)</span></li>
                <li class="flex items-start gap-2.5"><span class="w-2 h-2 rounded-full bg-[#18A8A8] mt-1.5 shrink-0"></span><span>Amby Lab – “Homeschool Scheduling” (ambylab.com)</span></li>
              </ul>
            </section>

            <!-- Call to Action Box (Links ONLY to School Timetable Tool) -->
            <div class="tc-surface-panel bg-[#f0fbfb] dark:bg-[#232140] border border-[#18A8A8]/30 dark:border-[#2f2b54] rounded-2xl p-6 text-center space-y-3">
              <div class="text-lg font-bold text-[#1d1e2c] dark:text-[#f5f4fc]">Build Your Custom Weekly Homeschool Schedule</div>
              <p class="text-sm text-[#6e6d7a] dark:text-[#a3a0c2]">Turn Morning Basket blocks, staggered lessons, and loop subjects into a printable weekly timetable.</p>
              <a href="/school-timetable-maker-for-teachers/" class="inline-flex items-center gap-2 bg-[#18A8A8] hover:bg-[#0f7676] text-white font-semibold text-sm px-6 py-3 rounded-xl transition-all shadow-sm">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                <span>Open School Timetable Tool</span>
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
  var hsState = { grade: 'kinder', method: 'five', dayIdx: 0, rollover: false, checked: {} };
  var hsFamilyState = { kids: 2, loopWeek: 1 };

  var HS_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
  var HS_FULL_DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

  var HS_DATA = {
    kinder: {
      label: 'Kindergarten (1–2 Hours/Day)',
      heading: 'Kindergarten & Early Elementary Weekly Rhythm (1–2 Hours/Day)',
      days: [
        { title: 'Story Time, Phonics & Outdoor Play', tasks: ['Morning Basket (30 min): Story time + Alphabet', 'Parent Lesson (45 min): Letter sounds', 'Independent Work (30–45 min): Writing + Phonics', 'Break/Outdoor Time: 30 min outdoor'] },
        { title: 'Read-Aloud & Numbers 1–10', tasks: ['Morning Basket (30 min): Read-aloud', 'Parent Lesson (45 min): Numbers 1–10', 'Independent Work (30–45 min): Math workbook', 'Break/Outdoor Time: 30 min play'] },
        { title: 'Sensory Discovery & Shapes', tasks: ['Morning Basket (30 min): Sensory play', 'Parent Lesson (45 min): Shapes', 'Independent Work (30–45 min): Drawing', 'Break/Outdoor Time: 30 min movement'] },
        { title: 'Read-Aloud & Fine Motor Skills', tasks: ['Morning Basket (30 min): Read-aloud', 'Parent Lesson (45 min): Colours', 'Independent Work (30–45 min): Fine motor', 'Break/Outdoor Time: 30 min outdoor'] },
        { title: 'Light Basket, Music & Free Choice', tasks: ['Morning Basket (30 min): Light basket', 'Parent Lesson (45 min): Review + Music', 'Independent Work (30–45 min): Free choice', 'Break/Outdoor Time: 45 min play'] }
      ]
    },
    upper: {
      label: 'Upper Elementary & Middle (3–4 Hours/Day)',
      heading: 'Upper Elementary & Middle School Weekly Schedule (3–4 Hours/Day)',
      days: [
        { title: 'Read-Aloud, Core Math & Science', tasks: ['Morning Basket: Read-aloud', 'Parent Lesson (60 min): Math (45 min)', 'Independent Work (2–2.5 hrs): Math + Science', 'Break/Outdoor: 30 min'] },
        { title: 'Discussion, Language Arts & History', tasks: ['Morning Basket: Group discussion', 'Parent Lesson (60 min): Language Arts', 'Independent Work (2–2.5 hrs): Writing + History', 'Break/Outdoor: 30 min'] },
        { title: 'Hands-On Science Lab & Project', tasks: ['Morning Basket: Hands-on science', 'Parent Lesson (60 min): Science (60 min)', 'Independent Work (2–2.5 hrs): Science project', 'Break/Outdoor: 30 min'] },
        { title: 'Read-Aloud & Math Mastery Review', tasks: ['Morning Basket: Read-aloud', 'Parent Lesson (60 min): Math (45 min)', 'Independent Work (2–2.5 hrs): Math review', 'Break/Outdoor: 30 min'] },
        { title: 'Light Basket, Music & Chores', tasks: ['Morning Basket: Light basket', 'Parent Lesson (60 min): Review + Music', 'Independent Work (2–2.5 hrs): Free choice + chores', 'Break/Outdoor: 45 min'] }
      ]
    },
    high: {
      label: 'High School Credit Track (4–5 Hours/Day)',
      heading: 'High School Independent & Credit-Tracking Weekly Timetable (4–5 Hours/Day)',
      days: [
        { title: 'Math Lesson & Online Coursework', tasks: ['Morning Work: Math lesson', 'Parent Check-in (30 min): Review', 'Independent Study (3–3.5 hrs): Math + English', 'Afternoon/Online: 2 hrs online'] },
        { title: 'Science Lab & History Synthesis', tasks: ['Morning Work: Science lab', 'Parent Check-in (30 min): Review', 'Independent Study (3–3.5 hrs): Science + History', 'Afternoon/Online: 2 hrs online'] },
        { title: 'English Composition & Math Practice', tasks: ['Morning Work: English writing', 'Parent Check-in (30 min): Review', 'Independent Study (3–3.5 hrs): English + Math', 'Afternoon/Online: 2 hrs online'] },
        { title: 'History Reading & Electives', tasks: ['Morning Work: History reading', 'Parent Check-in (30 min): Review', 'Independent Study (3–3.5 hrs): History + electives', 'Afternoon/Online: 2 hrs online'] },
        { title: 'Weekly Wrap-Up & Flexible Finish', tasks: ['Morning Work: Light review', 'Parent Check-in (30 min): Wrap-up', 'Independent Study (3–3.5 hrs): Free choice + chores', 'Afternoon/Online: 1 hr flexible'] }
      ]
    }
  };

  function renderHsExplorer() {
    var data = HS_DATA[hsState.grade];
    if (!data) return;

    var gActive = 'px-2.5 py-1.5 rounded-lg text-xs font-bold bg-[#18A8A8] text-white cursor-pointer transition-all';
    var gIdle = 'px-2.5 py-1.5 rounded-lg text-xs font-bold text-[#0f7676] dark:text-[#4fd1d1] cursor-pointer transition-all';
    var bk = document.getElementById('btnHsKinder');
    var bu = document.getElementById('btnHsUpper');
    var bh = document.getElementById('btnHsHigh');
    if (bk) bk.className = hsState.grade === 'kinder' ? gActive : gIdle;
    if (bu) bu.className = hsState.grade === 'upper' ? gActive : gIdle;
    if (bh) bh.className = hsState.grade === 'high' ? gActive : gIdle;

    var mf = document.getElementById('btnMethodFive');
    var m4 = document.getElementById('btnMethodFour');
    var ms = document.getElementById('btnMethodSplit');
    if (mf) mf.className = hsState.method === 'five' ? gActive : gIdle;
    if (m4) m4.className = hsState.method === 'four' ? gActive : gIdle;
    if (ms) ms.className = hsState.method === 'split' ? gActive : gIdle;

    var rBtn = document.getElementById('btnHsRollover');
    var rNote = document.getElementById('hsRolloverNote');
    if (rBtn) {
      rBtn.textContent = 'Roll-Over Rule: ' + (hsState.rollover ? 'On' : 'Off');
      rBtn.className = hsState.rollover
        ? 'px-3 py-1.5 rounded-xl text-xs font-bold bg-[#18A8A8] text-white cursor-pointer transition-all w-fit'
        : 'px-3 py-1.5 rounded-xl text-xs font-bold border border-[#18A8A8]/35 bg-white dark:bg-[#19172f] text-[#0f7676] dark:text-[#4fd1d1] cursor-pointer transition-all w-fit';
    }
    if (rNote) {
      rNote.classList.toggle('hidden', !hsState.rollover);
    }

    var dActive = 'px-2 py-2 rounded-xl text-xs font-bold bg-[#18A8A8] text-white cursor-pointer transition-all';
    var dIdle = 'px-2 py-2 rounded-xl text-xs font-bold bg-white dark:bg-[#19172f] text-[#0f7676] dark:text-[#4fd1d1] border border-[#18A8A8]/25 cursor-pointer transition-all';
    for (var i = 0; i < 5; i++) {
      var db = document.getElementById('btnHsDay' + i);
      if (db) {
        db.className = hsState.dayIdx === i ? dActive : dIdle;
        db.textContent = (i === 4 && hsState.method === 'four') ? 'Fri (Co-Op)' : HS_DAYS[i];
      }
    }

    var svgHead = document.getElementById('hsSvgHeading');
    var svgBox = document.getElementById('hsWeekSvg');
    if (svgHead) {
      var methodSuffix = hsState.method === 'four' ? ' • 4-Day + Friday Co-Op' : (hsState.method === 'split' ? ' • Split-Day Working Parent' : '');
      svgHead.textContent = data.heading + methodSuffix;
    }
    if (svgBox) {
      var w = 600 / 5;
      var rects = '';
      for (var j = 0; j < 5; j++) {
        var x = j * w;
        var isFriCoOp = (j === 4 && hsState.method === 'four');
        var fill = isFriCoOp ? '#7bdcdc' : (j === 4 ? '#18A8A8' : '#0f7676');
        var txtColor = fill === '#7bdcdc' ? '#1d1e2c' : '#ffffff';
        var label = isFriCoOp ? 'Co-Op & Trips' : (hsState.method === 'split' ? 'AM Core + PM Review' : HS_DAYS[j] + ' Core');
        var stroke = j === hsState.dayIdx ? ' stroke="#1d1e2c" stroke-width="2.5"' : '';
        rects += '<rect x="' + (x + 3).toFixed(1) + '" y="4" width="' + (w - 6).toFixed(1) + '" height="34" rx="6" fill="' + fill + '"' + stroke + ' />';
        rects += '<text x="' + (x + w / 2).toFixed(1) + '" y="25" text-anchor="middle" fill="' + txtColor + '" font-size="10.5" font-weight="700" font-family="sans-serif">' + label + '</text>';
      }
      svgBox.innerHTML = '<svg viewBox="0 0 600 42" class="w-full h-11" role="img" aria-label="Weekly homeschool 5-day block map">' + rects + '</svg>';
    }

    var dayObj = data.days[hsState.dayIdx];
    var tasks = dayObj.tasks.slice();
    if (hsState.method === 'four' && hsState.dayIdx === 4) {
      tasks = [
        'Co-Op / Field Trip: Group museum, nature walk, or homeschool co-op meetup',
        'Library Visit: Pick read-alouds for next week’s Morning Basket',
        'Catch-Up Slot: Finish any rolled-over exercises calmly',
        'Open White Space: Relaxed afternoon with zero textbook pressure'
      ];
    } else if (hsState.method === 'split') {
      tasks = [
        'Morning Core (Fresh Focus): ' + tasks[1].replace(/^[^:]+:\s*/, ''),
        'Midday Caregiver / Independent Block: ' + tasks[2].replace(/^[^:]+:\s*/, ''),
        'Evening Review (30 min after work): Review missed items + read-aloud',
        'Saturday Optional Light Block: 45 min calm independent catch-up (Sunday off)'
      ];
    }
    if (hsState.rollover) {
      tasks.unshift('Rolled-Over Lesson: Complete yesterday’s paused activity inside Morning Basket');
    }

    var badge = document.getElementById('hsDayBadge');
    var title = document.getElementById('hsDayTitle');
    var prog = document.getElementById('hsDayProgress');
    var listBox = document.getElementById('hsTasksList');
    if (badge) badge.textContent = HS_FULL_DAYS[hsState.dayIdx] + ' • ' + data.label;
    if (title) title.textContent = (hsState.method === 'four' && hsState.dayIdx === 4) ? 'Friday Co-Op, Library & Catch-Up Day' : dayObj.title;

    var doneCount = 0;
    var html = '';
    for (var k = 0; k < tasks.length; k++) {
      var cKey = hsState.grade + '_' + hsState.method + '_' + hsState.dayIdx + '_' + k;
      var isDone = !!hsState.checked[cKey];
      if (isDone) doneCount++;
      html += '<button type="button" onclick="toggleHsTask(\\'' + cKey + '\\')" class="w-full text-left flex items-center gap-3 p-2.5 rounded-lg border transition-all cursor-pointer ' +
        (isDone ? 'bg-[#18A8A8]/15 border-[#18A8A8]' : 'bg-[#f0fbfb] dark:bg-[#232140] border-[#18A8A8]/20 dark:border-[#2f2b54]') + '">' +
        '<span class="w-4 h-4 rounded flex items-center justify-center border shrink-0 ' + (isDone ? 'bg-[#18A8A8] border-[#18A8A8] text-white' : 'border-[#18A8A8] bg-white dark:bg-[#19172f]') + '">' +
        (isDone ? '✓' : '') + '</span>' +
        '<span class="text-xs sm:text-sm ' + (isDone ? 'line-through text-[#6e6d7a]' : 'text-[#1d1e2c] dark:text-[#f5f4fc] font-medium') + '">' + tasks[k] + '</span>' +
      '</button>';
    }
    if (prog) prog.textContent = doneCount + ' / ' + tasks.length + ' Completed';
    if (listBox) listBox.innerHTML = html;
  }

  function setHsGrade(grade) { hsState.grade = grade; renderHsExplorer(); }
  function setHsMethod(method) { hsState.method = method; renderHsExplorer(); }
  function selectHsDay(idx) { hsState.dayIdx = idx; renderHsExplorer(); }
  function toggleHsRollover() { hsState.rollover = !hsState.rollover; renderHsExplorer(); }
  function toggleHsTask(cKey) { hsState.checked[cKey] = !hsState.checked[cKey]; renderHsExplorer(); }

  var MULTI_AGE_PLANS = {
    2: [
      { slot: '8:30 – 9:15 AM • Morning Basket (Combined)', desc: 'Both kids together: Read-aloud + shared History or Science story.' },
      { slot: '9:15 – 10:00 AM • Rotation Block A', desc: 'Child A does 1-on-1 Math/Reading with Parent while Child B completes Independent Workbook.' },
      { slot: '10:00 – 10:45 AM • Rotation Block B', desc: 'Parent switches to Child B for core instruction while Child A does independent reading/writing.' },
      { slot: '11:00 – 11:45 AM • Combined Content & White Space', desc: 'Joint History + Science project (45 min) followed by open white space for errands & play.' }
    ],
    3: [
      { slot: '8:30 – 9:15 AM • Morning Basket (All 3 Together)', desc: 'Group read-aloud, calendar, and Loop Subject (Art/Music/Science/Geography).' },
      { slot: '9:15 – 10:00 AM • Staggered Round 1', desc: 'Parent teaches Child A (youngest); Child B & Child C complete independent math/writing.' },
      { slot: '10:00 – 11:00 AM • Staggered Round 2', desc: 'Parent alternates 30 min each with Child B and Child C while peers read or finish work.' },
      { slot: '11:15 – 12:00 PM • Combined History/Science + Buffer', desc: 'All 3 ages share one 45-min History + Science block, saving 2–3 hours weekly.' }
    ],
    4: [
      { slot: '8:30 – 9:15 AM • Morning Basket + Quiet Toddler Basket', desc: 'Toddler gets quiet puzzles & board books while older 3 gather for Morning Basket.' },
      { slot: '9:15 – 10:15 AM • Paired Rotation (Parent + Older Supervisor)', desc: 'Parent teaches Early Reader; eldest student rotates a 15-min toddler play block while Child 2 & 3 do solo math.' },
      { slot: '10:15 – 11:30 AM • Middle & High School Check-Ins', desc: 'Parent checks in with older students; younger sibling plays with quiet basket.' },
      { slot: '11:30 AM – 12:15 PM • White Space, Nap & Reset', desc: 'Protected 45-minute window for toddler nap, lunch prep, and household chores.' }
    ]
  };

  var LOOP_WEEKS = {
    1: '<strong>Week 1 – Art Focus:</strong> Watercolors, sketching, or picture study inside your Morning Basket without crowding daily math and reading.',
    2: '<strong>Week 2 – Music Focus:</strong> Composer listening, rhythm games, or instrument practice — rotate cleanly before moving to Science.',
    3: '<strong>Week 3 – Hands-On Science Focus:</strong> Nature journals, simple kitchen experiments, and group demonstrations across all ages.',
    4: '<strong>Week 4 – Geography Focus:</strong> Map tracing, world capitals, and cultural read-alouds, then loop smoothly back to Week 1.'
  };

  function renderHsFamilyLoop() {
    var kActive = 'px-2.5 py-1.5 rounded-lg text-xs font-bold bg-[#18A8A8] text-white cursor-pointer transition-all';
    var kIdle = 'px-2.5 py-1.5 rounded-lg text-xs font-bold text-[#0f7676] dark:text-[#4fd1d1] cursor-pointer transition-all';
    [2, 3, 4].forEach(function (n) {
      var b = document.getElementById('btnKids' + n);
      if (b) b.className = hsFamilyState.kids === n ? kActive : kIdle;
    });

    var grid = document.getElementById('hsMultiAgeGrid');
    var slots = MULTI_AGE_PLANS[hsFamilyState.kids] || MULTI_AGE_PLANS[2];
    if (grid) {
      grid.innerHTML = slots.map(function (item) {
        return '<div class="tc-surface-card bg-white dark:bg-[#19172f] border border-[#18A8A8]/20 dark:border-[#2f2b54] rounded-xl p-4 space-y-1.5">' +
          '<div class="text-xs font-bold text-[#0f7676] dark:text-[#4fd1d1]">' + item.slot + '</div>' +
          '<p class="text-xs sm:text-sm text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">' + item.desc + '</p>' +
        '</div>';
      }).join('');
    }

    var lActive = 'px-2.5 py-1 rounded-lg text-xs font-bold bg-[#18A8A8] text-white cursor-pointer transition-all';
    var lIdle = 'px-2.5 py-1 rounded-lg text-xs font-bold bg-[#f0fbfb] dark:bg-[#232140] text-[#0f7676] dark:text-[#4fd1d1] border border-[#18A8A8]/25 cursor-pointer transition-all';
    [1, 2, 3, 4].forEach(function (w) {
      var lb = document.getElementById('btnLoop' + w);
      if (lb) lb.className = hsFamilyState.loopWeek === w ? lActive : lIdle;
    });

    var outL = document.getElementById('outHsLoopDetail');
    if (outL) outL.innerHTML = LOOP_WEEKS[hsFamilyState.loopWeek] || LOOP_WEEKS[1];
  }

  function setHsKids(n) { hsFamilyState.kids = n; renderHsFamilyLoop(); }
  function setHsLoopWeek(w) { hsFamilyState.loopWeek = w; renderHsFamilyLoop(); }

  function toggleHsFaq(btn) {
    var item = btn.closest('.faq-accordion-item');
    if (!item) return;
    var ans = item.querySelector('.faq-answer');
    var chev = item.querySelector('.faq-chevron');
    if (ans) ans.classList.toggle('hidden');
    if (chev) chev.classList.toggle('rotate-180');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      renderHsExplorer();
      renderHsFamilyLoop();
    });
  } else {
    renderHsExplorer();
    renderHsFamilyLoop();
  }
`;

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "Weekly Homeschool Schedule Template",
  "description": "Free printable and editable weekly homeschool schedule templates for kindergarten, elementary, middle, and high school, plus multi-age rotation and 4-day rhythm systems.",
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
    "@id": "https://timetablecreator.online/blog/weekly-homeschool-schedule-template/"
  },
  "datePublished": "2026-01-15T08:00:00+00:00",
  "dateModified": "2026-12-02T08:00:00+00:00"
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://timetablecreator.online/" },
    { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://timetablecreator.online/blog/" },
    { "@type": "ListItem", "position": 3, "name": "Weekly Homeschool Schedule Template", "item": "https://timetablecreator.online/blog/weekly-homeschool-schedule-template/" }
  ]
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "How many hours should my children study per day?",
      "acceptedAnswer": { "@type": "Answer", "text": "1–2 hours for kindergarten, 3–4 hours for upper elementary, and 4–5 hours for high school. The template automatically adjusts." }
    },
    {
      "@type": "Question",
      "name": "Can I use the same template for different ages?",
      "acceptedAnswer": { "@type": "Answer", "text": "Yes. The staggered planner (Template 3) works perfectly for mixed-age families." }
    },
    {
      "@type": "Question",
      "name": "What if I have co-ops on Fridays?",
      "acceptedAnswer": { "@type": "Answer", "text": "Leave Friday completely open for co-ops and field trips. The 4-day week makes it easy." }
    },
    {
      "@type": "Question",
      "name": "How do I handle online classes?",
      "acceptedAnswer": { "@type": "Answer", "text": "I treat online classes like live lessons and block them in the morning basket. This keeps everything consistent." }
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
  title: 'Weekly Homeschool Schedule Template',
  description: 'Free printable and editable weekly homeschool schedule templates for kindergarten, elementary, middle, and high school, plus multi-age rotation and 4-day rhythm systems.',
  canonicalUrl: 'https://timetablecreator.online/blog/weekly-homeschool-schedule-template/',
  robotsMeta: '<meta name="robots" content="index, follow" />',
  activePage: 'blog',
  mainContent: mainContent,
  additionalHead: additionalHead,
  pageScript: pageScript
});

const dir = path.join(__dirname, '../public/blog/weekly-homeschool-schedule-template');
fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(path.join(dir, 'index.html'), doc, 'utf8');
console.log('Successfully generated public/blog/weekly-homeschool-schedule-template/index.html');
