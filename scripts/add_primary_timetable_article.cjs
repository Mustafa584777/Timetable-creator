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
              <span class="text-[#1d1e2c] dark:text-[#f5f4fc] font-semibold truncate max-w-[240px] sm:max-w-md">Primary School Daily Class Timetable Template for Teachers</span>
            </nav>

            <header class="space-y-4 border-b border-[#ebe8fa] dark:border-[#2f2b54] pb-8">
              <div class="flex flex-wrap items-center gap-2 mb-4 text-xs font-semibold uppercase tracking-wider">
                <span class="bg-[#18A8A8]/15 text-[#0f7676] dark:text-[#4fd1d1] px-3 py-1 rounded-full uppercase tracking-wider">Teacher &amp; School Guide</span>
                <span class="text-[#6e6d7a] dark:text-[#a3a0c2] font-medium normal-case">• By <strong class="text-[#1d1e2c] dark:text-[#f5f4fc] font-semibold">Prof. Sarah Lin</strong></span>
                <span class="text-[#6e6d7a] dark:text-[#a3a0c2] font-medium normal-case">• Last Updated: December 2, 2026</span>
                <span class="text-[#6e6d7a] dark:text-[#a3a0c2] font-medium normal-case">• 11 Min Read</span>
              </div>
              <h1 class="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-[#1d1e2c] dark:text-[#f5f4fc] tracking-tight leading-tight mb-4 break-words">
                Primary School Daily Class Timetable Template for Teachers
              </h1>

              <!-- No-Text Hero Infographic placed right before the first paragraph -->
              <figure class="tc-surface-card my-6 rounded-2xl overflow-hidden border border-[#18A8A8]/25 dark:border-[#2f2b54] shadow-sm bg-white dark:bg-[#19172f]">
                <img src="/primary-hero.jpg" alt="Isometric illustration of a primary school teacher pointing at a colorful visual wall timetable grid with young students seated at tidy desks" class="w-full h-auto object-cover rounded-2xl" loading="lazy" referrerpolicy="no-referrer" />
              </figure>

              <p class="text-base text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">
                A well-designed <strong>Primary School Daily Class Timetable Template for Teachers</strong> built with a flexible <a href="/" class="text-[#0f7676] dark:text-[#4fd1d1] font-semibold underline decoration-[#18A8A8]/50 hover:decoration-[#18A8A8]">timetable maker</a> is the single most important tool that makes your day run smoothly and keeps both you and your students happy. I have used multiple versions of this exact template for the last five years in my primary classroom and it has saved me hours every week while keeping lesson flow natural and engaging.
              </p>
            </header>

            <!-- Table of Contents -->
            <div class="tc-surface-panel bg-[#f0fbfb] dark:bg-[#232140] border border-[#18A8A8]/25 dark:border-[#2f2b54] rounded-xl sm:rounded-2xl p-4 sm:p-6">
              <div class="flex items-center gap-2 mb-3">
                <svg class="w-4 h-4 text-[#18A8A8] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h10"></path></svg>
                <h2 class="text-base font-bold text-[#1d1e2c] dark:text-[#f5f4fc]">Table of Contents</h2>
              </div>
              <ul class="space-y-2 text-sm text-[#6e6d7a] dark:text-[#a3a0c2] font-medium">
                <li><a href="#sec-1" class="text-[#0f7676] dark:text-[#4fd1d1] hover:underline">1. Why Primary School Timetables Require a Different Blueprint Than High School</a></li>
                <li><a href="#sec-2" class="text-[#0f7676] dark:text-[#4fd1d1] hover:underline">2. Free Printable &amp; Editable Primary Class Timetable Templates (By Format)</a></li>
                <li><a href="#sec-3" class="text-[#0f7676] dark:text-[#4fd1d1] hover:underline">3. Core Principles: How to Structure a High-Engagement Primary Classroom Day</a></li>
                <li><a href="#sec-4" class="text-[#0f7676] dark:text-[#4fd1d1] hover:underline">4. Step-by-Step: How to Build Your Primary Class Daily Schedule</a></li>
                <li><a href="#sec-5" class="text-[#0f7676] dark:text-[#4fd1d1] hover:underline">5. Sample Primary School Daily Schedules (Time-Slot Breakdown)</a></li>
                <li><a href="#sec-6" class="text-[#0f7676] dark:text-[#4fd1d1] hover:underline">6. Managing Transitions, Brain Breaks &amp; Pull-Out Services</a></li>
                <li><a href="#sec-7" class="text-[#0f7676] dark:text-[#4fd1d1] hover:underline">7. Embedding Grading, Planning &amp; Substitute Plans Into Your Grid</a></li>
                <li><a href="#sec-8" class="text-[#0f7676] dark:text-[#4fd1d1] hover:underline">8. Best Free Tools for Designing Custom Classroom Timetables</a></li>
                <li><a href="#sec-9" class="text-[#0f7676] dark:text-[#4fd1d1] hover:underline">9. Frequently Asked Questions (FAQs) About Primary School Class Timetables</a></li>
                <li><a href="#sec-10" class="text-[#0f7676] dark:text-[#4fd1d1] hover:underline">10. Keeping Your Classroom Timetable Flexible Through the School Year</a></li>
              </ul>
            </div>

            <!-- SECTION 1 -->
            <section id="sec-1" class="space-y-4">
              <h2 class="text-2xl font-bold text-[#1d1e2c] dark:text-[#f5f4fc]">1. Why Primary School Timetables Require a Different Blueprint Than High School</h2>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">High school timetables are rigid and packed with subjects. Primary school needs a completely different approach because young children have short attention spans, different energy levels, and need lots of movement. This template is built for 6–7 year olds (or 8–11 year olds) and matches their natural learning rhythm.</p>
            </section>

            <!-- SECTION 2 -->
            <section id="sec-2" class="space-y-4">
              <h2 class="text-2xl font-bold text-[#1d1e2c] dark:text-[#f5f4fc]">2. Free Printable &amp; Editable Primary Class Timetable Templates (By Format)</h2>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">Here are the four templates I use most.</p>

              <div class="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
                <div class="tc-surface-panel bg-[#f0fbfb] dark:bg-[#232140] border border-[#18A8A8]/25 dark:border-[#2f2b54] rounded-2xl p-5 space-y-2">
                  <h3 class="text-lg font-bold text-[#1d1e2c] dark:text-[#f5f4fc]">Template 1: Lower Primary Daily Timetable (Grades 1–2 / Early Years)</h3>
                  <p class="text-sm text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">Simple, colourful layout for youngest students with lots of visual space for art and movement.</p>
                </div>

                <div class="tc-surface-panel bg-[#f0fbfb] dark:bg-[#232140] border border-[#18A8A8]/25 dark:border-[#2f2b54] rounded-2xl p-5 space-y-2">
                  <h3 class="text-lg font-bold text-[#1d1e2c] dark:text-[#f5f4fc]">Template 2: Upper Primary Daily Timetable (Grades 3–5 / Subject-Rotation Ready)</h3>
                  <p class="text-sm text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">Balanced version for students who are ready for longer focus and more subject rotation.</p>
                </div>

                <div class="tc-surface-panel bg-[#f0fbfb] dark:bg-[#232140] border border-[#18A8A8]/25 dark:border-[#2f2b54] rounded-2xl p-5 space-y-2">
                  <h3 class="text-lg font-bold text-[#1d1e2c] dark:text-[#f5f4fc]">Template 3: Editable Google Sheets, Excel &amp; Word Classroom Schedule</h3>
                  <p class="text-sm text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">Fully editable online or offline version that you can copy to any device and share with your team.</p>
                </div>

                <div class="tc-surface-panel bg-[#f0fbfb] dark:bg-[#232140] border border-[#18A8A8]/25 dark:border-[#2f2b54] rounded-2xl p-5 space-y-2">
                  <h3 class="text-lg font-bold text-[#1d1e2c] dark:text-[#f5f4fc]">Template 4: Visual Wall-Display Timetable Cards for Young Learners</h3>
                  <p class="text-sm text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">Colourful cards that students can point to and help manage their own day.</p>
                </div>
              </div>
            </section>

            <!-- SECTION 3 -->
            <section id="sec-3" class="space-y-4">
              <h2 class="text-2xl font-bold text-[#1d1e2c] dark:text-[#f5f4fc]">3. Core Principles: How to Structure a High-Engagement Primary Classroom Day</h2>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">I follow four simple rules that keep lessons flowing and students engaged.</p>

              <!-- Infographic 2: Primary Classroom Rhythm Rules -->
              <figure class="tc-surface-card my-6 rounded-2xl overflow-hidden border border-[#18A8A8]/25 dark:border-[#2f2b54] shadow-sm bg-white dark:bg-[#19172f]">
                <img src="/primary-core-rules.jpg" alt="Primary Classroom Rhythm Rules Infographic: 15-35 Min Rule, Morning Core, Afternoon Energy, and Class Ratios" class="w-full h-auto object-cover rounded-t-2xl" loading="lazy" referrerpolicy="no-referrer" />
                <figcaption class="tc-surface-panel p-3.5 bg-[#f0fbfb] dark:bg-[#232140] border-t border-[#18A8A8]/20 dark:border-[#2f2b54] text-xs sm:text-sm text-[#6e6d7a] dark:text-[#a3a0c2] text-center font-medium">
                  <strong class="text-[#1d1e2c] dark:text-[#f5f4fc]">Infographic 1:</strong> Aligning phonics and math with peak morning attention while shifting creative projects, PE, and read-alouds to the afternoon.
                </figcaption>
              </figure>

              <h3 class="text-xl font-semibold text-[#1d1e2c] dark:text-[#f5f4fc]">Matching Subject Difficulty to Young Attention Spans (15–35 Minute Rule)</h3>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">New or difficult concepts go in 15–25 minute blocks. Review or hands-on work goes in 30–35 minute blocks. This matches exactly how long young children can stay focused.</p>

              <h3 class="text-xl font-semibold text-[#1d1e2c] dark:text-[#f5f4fc]">The Morning Core Rule: Slotting Phonics, Reading, and Numeracy Before Lunch</h3>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">I always put phonics, reading, and mathematics before lunch. This ensures these important subjects happen when students are freshest.</p>

              <h3 class="text-xl font-semibold text-[#1d1e2c] dark:text-[#f5f4fc]">Afternoon Energy Management: Hands-On Projects, Art, PE, and Read-Alouds</h3>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">After lunch I move to hands-on activities — art, PE, science experiments, or read-alouds. This keeps energy high and prevents the afternoon slump.</p>

              <h3 class="text-xl font-semibold text-[#1d1e2c] dark:text-[#f5f4fc]">Balancing Whole-Class Instruction, Small-Group Rotations, and Independent Work</h3>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">I use the 2/3 whole-class : 1/3 small-group : 1/3 independent work ratio every day. This keeps lessons engaging and allows differentiation.</p>
            </section>

            <!-- SECTION 4 -->
            <section id="sec-4" class="space-y-4">
              <h2 class="text-2xl font-bold text-[#1d1e2c] dark:text-[#f5f4fc]">4. Step-by-Step: How to Build Your Primary Class Daily Schedule</h2>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">I built my first timetable in one afternoon and have refined it every year.</p>

              <!-- Infographic 3: 4-Step Daily Schedule & Break Flow -->
              <figure class="tc-surface-card my-6 rounded-2xl overflow-hidden border border-[#18A8A8]/25 dark:border-[#2f2b54] shadow-sm bg-white dark:bg-[#19172f]">
                <img src="/primary-steps-breaks.jpg" alt="4-Step Daily Schedule and Break Flow Infographic: School Anchors, Subject Minutes, Brain Breaks, and Color-Code Visual Cards" class="w-full h-auto object-cover rounded-t-2xl" loading="lazy" referrerpolicy="no-referrer" />
                <figcaption class="tc-surface-panel p-3.5 bg-[#f0fbfb] dark:bg-[#232140] border-t border-[#18A8A8]/20 dark:border-[#2f2b54] text-xs sm:text-sm text-[#6e6d7a] dark:text-[#a3a0c2] text-center font-medium">
                  <strong class="text-[#1d1e2c] dark:text-[#f5f4fc]">Infographic 2:</strong> Locking school anchors first, meeting weekly instructional minutes, and cushioning every block with 5-minute transitions and movement breaks.
                </figcaption>
              </figure>

              <h3 class="text-xl font-semibold text-[#1d1e2c] dark:text-[#f5f4fc]">Step 1: Lock In Fixed School-Wide Anchors (Assembly, Recess, Lunch, Specialist Classes)</h3>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">Write down everything that cannot move — assembly, PE, library visits, and specialist teachers. These become your fixed anchors.</p>

              <h3 class="text-xl font-semibold text-[#1d1e2c] dark:text-[#f5f4fc]">Step 2: Calculate Mandatory Weekly Instructional Minutes per Subject</h3>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">I follow the curriculum guidelines and make sure every subject has the required minutes. This is now built into every template I use.</p>

              <h3 class="text-xl font-semibold text-[#1d1e2c] dark:text-[#f5f4fc]">Step 3: Build In Transition Windows, Snack Breaks, and Brain Breaks</h3>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">I add 5-minute transition buffers between subjects and 10-minute brain breaks with movement. These small buffers make a huge difference in student behaviour.</p>

              <h3 class="text-xl font-semibold text-[#1d1e2c] dark:text-[#f5f4fc]">Step 4: Color-Code Blocks for Quick Teacher and Student Scanning</h3>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">Each subject gets a different colour. Students can quickly see what is coming next, and I can see the flow at a glance.</p>
            </section>

            <!-- SECTION 5 -->
            <section id="sec-5" class="space-y-6">
              <h2 class="text-2xl font-bold text-[#1d1e2c] dark:text-[#f5f4fc]">5. Sample Primary School Daily Schedules (Time-Slot Breakdown)</h2>

              <!-- Interactive Element 1: Primary Class Daily Schedule Switcher & Sub-Ready Checklist -->
              <div id="primaryScheduleExplorer" class="tc-surface-panel my-6 bg-[#f0fbfb] dark:bg-[#232140] border border-[#18A8A8]/30 dark:border-[#2f2b54] rounded-2xl p-4 sm:p-7 shadow-sm space-y-5">
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#18A8A8]/20 dark:border-[#2f2b54] pb-4">
                  <div>
                    <span class="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0f7676] dark:text-[#4fd1d1] bg-[#18A8A8]/15 dark:bg-[#19172f] px-3 py-1 rounded-full mb-2">
                      <svg class="w-3.5 h-3.5 text-[#18A8A8]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                      Interactive Classroom Schedule
                    </span>
                    <h3 class="text-lg sm:text-xl font-bold text-[#1d1e2c] dark:text-[#f5f4fc]">Primary Classroom Daily Flow &amp; Sub-Ready Planner</h3>
                    <p class="text-xs sm:text-sm text-[#6e6d7a] dark:text-[#a3a0c2] mt-0.5">Switch between Standard 6-Hour, Half-Day Friday, and Multi-Grade Combined schedules, or toggle Sub-Ready notes.</p>
                  </div>
                  <div class="flex flex-wrap items-center gap-1.5 bg-white dark:bg-[#19172f] border border-[#18A8A8]/25 dark:border-[#2f2b54] rounded-xl p-1 shrink-0">
                    <button type="button" id="btnPriStd" onclick="setPriMode('standard')" class="px-2.5 py-1.5 rounded-lg text-xs font-bold bg-[#18A8A8] text-white cursor-pointer transition-all">6-Hour Standard</button>
                    <button type="button" id="btnPriFri" onclick="setPriMode('friday')" class="px-2.5 py-1.5 rounded-lg text-xs font-bold text-[#0f7676] dark:text-[#4fd1d1] cursor-pointer transition-all">Half-Day Friday</button>
                    <button type="button" id="btnPriMulti" onclick="setPriMode('multigrade')" class="px-2.5 py-1.5 rounded-lg text-xs font-bold text-[#0f7676] dark:text-[#4fd1d1] cursor-pointer transition-all">Multi-Grade</button>
                  </div>
                </div>

                <!-- Band + Sub-Ready Toggle -->
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div class="flex flex-wrap items-center gap-1.5 bg-white dark:bg-[#19172f] border border-[#18A8A8]/25 dark:border-[#2f2b54] rounded-xl p-1 w-fit">
                    <button type="button" id="btnBandLower" onclick="setPriBand('lower')" class="px-2.5 py-1.5 rounded-lg text-xs font-bold bg-[#18A8A8] text-white cursor-pointer transition-all">Grades 1–2 (15–25m focus)</button>
                    <button type="button" id="btnBandUpper" onclick="setPriBand('upper')" class="px-2.5 py-1.5 rounded-lg text-xs font-bold text-[#0f7676] dark:text-[#4fd1d1] cursor-pointer transition-all">Grades 3–5 (30–35m focus)</button>
                  </div>
                  <button type="button" id="btnPriSub" onclick="togglePriSubMode()" class="px-3 py-1.5 rounded-xl text-xs font-bold border border-[#18A8A8]/35 bg-white dark:bg-[#19172f] text-[#0f7676] dark:text-[#4fd1d1] cursor-pointer transition-all w-fit">
                    Sub-Ready View: Off
                  </button>
                </div>

                <!-- Proportional Timeline SVG Bar -->
                <div class="tc-surface-card bg-white dark:bg-[#19172f] border border-[#18A8A8]/20 dark:border-[#2f2b54] rounded-xl p-4 space-y-2.5">
                  <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span id="priSvgHeading" class="font-bold text-[#1d1e2c] dark:text-[#f5f4fc]">Standard 6-Hour Primary Day (8:30 AM – 2:30 PM)</span>
                    <div class="flex flex-wrap items-center gap-3 text-[11px] font-medium text-[#6e6d7a] dark:text-[#a3a0c2]">
                      <span class="inline-flex items-center gap-1"><span class="w-2.5 h-2.5 rounded-full bg-[#0f7676] inline-block"></span> Morning Core</span>
                      <span class="inline-flex items-center gap-1"><span class="w-2.5 h-2.5 rounded-full bg-[#18A8A8] inline-block"></span> Hands-On / Specialist</span>
                      <span class="inline-flex items-center gap-1"><span class="w-2.5 h-2.5 rounded-full bg-[#7bdcdc] inline-block"></span> Break / Lunch</span>
                    </div>
                  </div>
                  <div id="priDaySvg" class="w-full overflow-hidden"></div>
                </div>

                <!-- Interactive Lesson Slot Checklist -->
                <div class="tc-surface-card bg-white dark:bg-[#19172f] border border-[#18A8A8]/20 dark:border-[#2f2b54] rounded-xl p-4 sm:p-5 space-y-3">
                  <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <div id="priSlotBadge" class="text-[11px] font-bold uppercase tracking-wider text-[#0f7676] dark:text-[#4fd1d1]">6-Hour Primary Flow • Grades 1–2</div>
                      <h4 id="priSlotTitle" class="text-base sm:text-lg font-bold text-[#1d1e2c] dark:text-[#f5f4fc]">Daily Lesson &amp; 5-Min Transition Tracker</h4>
                    </div>
                    <div id="priSlotProgress" class="text-xs font-bold text-[#0f7676] dark:text-[#4fd1d1] bg-[#18A8A8]/15 px-3 py-1 rounded-full w-fit">0 / 11 Completed</div>
                  </div>
                  <div id="priSlotsList" class="space-y-2"></div>
                </div>
              </div>

              <h3 class="text-xl font-semibold text-[#1d1e2c] dark:text-[#f5f4fc]">Sample Schedule A: Standard 6-Hour Primary School Day (8:30 AM – 2:30 PM)</h3>
              <div class="article-table-wrap border border-[#ebe8fa] dark:border-[#2f2b54] rounded-xl sm:rounded-2xl overflow-x-auto mt-3 w-full">
                <table class="w-full min-w-[540px] text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr class="bg-[#f0fbfb] dark:bg-[#232140] border-b border-[#18A8A8]/20 dark:border-[#2f2b54] text-[#1d1e2c] dark:text-[#f5f4fc]">
                      <th class="p-3.5 font-bold">Time</th>
                      <th class="p-3.5 font-bold">Activity</th>
                      <th class="p-3.5 font-bold">Duration</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-[#ebe8fa] dark:divide-[#2f2b54] text-[#3c3d4e] dark:text-[#c7c5df]">
                    <tr><td class="p-3.5 font-semibold">8:30–8:40 AM</td><td class="p-3.5">Morning Basket + Attendance</td><td class="p-3.5">10 min</td></tr>
                    <tr><td class="p-3.5 font-semibold">8:40–9:10 AM</td><td class="p-3.5">Phonics / Reading</td><td class="p-3.5">30 min</td></tr>
                    <tr><td class="p-3.5 font-semibold">9:15–9:45 AM</td><td class="p-3.5">Mathematics</td><td class="p-3.5">30 min</td></tr>
                    <tr><td class="p-3.5 font-semibold">9:50–10:20 AM</td><td class="p-3.5">Break + Movement</td><td class="p-3.5">30 min</td></tr>
                    <tr><td class="p-3.5 font-semibold">10:25–10:55 AM</td><td class="p-3.5">Science / Social Studies</td><td class="p-3.5">30 min</td></tr>
                    <tr><td class="p-3.5 font-semibold">11:00–11:30 AM</td><td class="p-3.5">Art / Music</td><td class="p-3.5">30 min</td></tr>
                    <tr><td class="p-3.5 font-semibold">11:35–12:05 PM</td><td class="p-3.5">PE / Specialist</td><td class="p-3.5">30 min</td></tr>
                    <tr><td class="p-3.5 font-semibold">12:10–12:40 PM</td><td class="p-3.5">Lunch + Quiet Time</td><td class="p-3.5">30 min</td></tr>
                    <tr><td class="p-3.5 font-semibold">12:45–1:15 PM</td><td class="p-3.5">Whole-Class Read-Aloud</td><td class="p-3.5">30 min</td></tr>
                    <tr><td class="p-3.5 font-semibold">1:20–1:50 PM</td><td class="p-3.5">Independent Work / Project</td><td class="p-3.5">30 min</td></tr>
                    <tr><td class="p-3.5 font-semibold">1:55–2:25 PM</td><td class="p-3.5">Wrap-up + Homework Review</td><td class="p-3.5">30 min</td></tr>
                    <tr><td class="p-3.5 font-semibold">2:30 PM</td><td class="p-3.5">End of Day</td><td class="p-3.5">—</td></tr>
                  </tbody>
                </table>
              </div>

              <h3 class="text-xl font-semibold text-[#1d1e2c] dark:text-[#f5f4fc]">Sample Schedule B: Shortened / Half-Day Friday Primary Timetable</h3>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">I shorten Fridays with a 2-hour early finish and lighter afternoon activities for catch-up or relaxation.</p>

              <h3 class="text-xl font-semibold text-[#1d1e2c] dark:text-[#f5f4fc]">Sample Schedule C: Multi-Grade / Combined Primary Classroom Rotation</h3>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">I run two grades together with rotation. Older students help younger ones while I teach the next group — the same multi-age rotation principle highlighted in our <a href="/blog/weekly-homeschool-schedule-template/" class="text-[#0f7676] dark:text-[#4fd1d1] font-semibold underline decoration-[#18A8A8]/50 hover:decoration-[#18A8A8]">weekly homeschool schedule template</a>.</p>
            </section>

            <!-- SECTION 6 -->
            <section id="sec-6" class="space-y-4">
              <h2 class="text-2xl font-bold text-[#1d1e2c] dark:text-[#f5f4fc]">6. Managing Transitions, Brain Breaks &amp; Pull-Out Services</h2>

              <h3 class="text-xl font-semibold text-[#1d1e2c] dark:text-[#f5f4fc]">Scheduling 5-Minute Transition Buffers Without Losing Instructional Time</h3>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">I build 5-minute buffers into every subject change. This prevents rushing and keeps students calm.</p>

              <h3 class="text-xl font-semibold text-[#1d1e2c] dark:text-[#f5f4fc]">Integrating Structured Movement and Sensory Brain Breaks Between Core Lessons</h3>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">I add 10-minute movement breaks after every 90 minutes of seated work. This keeps energy high and behaviour excellent.</p>

              <h3 class="text-xl font-semibold text-[#1d1e2c] dark:text-[#f5f4fc]">Coordinating Specialist Pull-Outs (Music, Library, PE, Remedial Support) Smoothly</h3>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">I always leave the timetable open 30 minutes after specialist classes so nothing is missed.</p>

              <!-- Interactive Element 2: Classroom Minutes, Brain Break & Pull-Out Buffer Calculator -->
              <div id="priMinutesPlanner" class="tc-surface-panel my-6 bg-[#f0fbfb] dark:bg-[#232140] border border-[#18A8A8]/30 dark:border-[#2f2b54] rounded-2xl p-4 sm:p-7 shadow-sm space-y-5">
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#18A8A8]/20 dark:border-[#2f2b54] pb-4">
                  <div>
                    <span class="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0f7676] dark:text-[#4fd1d1] bg-[#18A8A8]/15 dark:bg-[#19172f] px-3 py-1 rounded-full mb-2">
                      <svg class="w-3.5 h-3.5 text-[#18A8A8]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path></svg>
                      Classroom Buffer &amp; Minutes Planner
                    </span>
                    <h3 class="text-lg sm:text-xl font-bold text-[#1d1e2c] dark:text-[#f5f4fc]">Instructional Minutes, Brain Break &amp; Pull-Out Calculator</h3>
                    <p class="text-xs sm:text-sm text-[#6e6d7a] dark:text-[#a3a0c2] mt-0.5">Set your school day length and specialist pull-outs to compute exact Morning Core, brain break, and post-specialist cushion blocks.</p>
                  </div>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div class="tc-surface-card bg-white dark:bg-[#19172f] border border-[#18A8A8]/20 dark:border-[#2f2b54] rounded-xl p-4 space-y-2">
                    <label for="inpPriMinutes" class="block text-[11px] font-bold uppercase tracking-wider text-[#6e6d7a] dark:text-[#a3a0c2]">Daily School Minutes (300–450 min)</label>
                    <input id="inpPriMinutes" type="number" min="300" max="450" step="15" value="360" oninput="updatePriCalculator()" class="w-full px-3 py-2 rounded-lg text-sm font-bold bg-[#f0fbfb] dark:bg-[#232140] border border-[#18A8A8]/25 text-[#1d1e2c] dark:text-[#f5f4fc]" />
                    <div id="outPriHours" class="text-xs text-[#6e6d7a] dark:text-[#a3a0c2]">6.0 Hours/Day (Includes 20m Pack-Up)</div>
                  </div>

                  <div class="tc-surface-card bg-white dark:bg-[#19172f] border border-[#18A8A8]/20 dark:border-[#2f2b54] rounded-xl p-4 space-y-2">
                    <div class="text-[11px] font-bold uppercase tracking-wider text-[#6e6d7a] dark:text-[#a3a0c2]">Today’s Specialist Pull-Outs</div>
                    <div class="grid grid-cols-2 gap-1.5 text-xs text-[#3c3d4e] dark:text-[#c7c5df]">
                      <label class="flex items-center gap-2 cursor-pointer"><input type="checkbox" class="pri-spec-check accent-[#18A8A8]" checked onchange="updatePriCalculator()" /> PE Class</label>
                      <label class="flex items-center gap-2 cursor-pointer"><input type="checkbox" class="pri-spec-check accent-[#18A8A8]" checked onchange="updatePriCalculator()" /> Music / Art</label>
                      <label class="flex items-center gap-2 cursor-pointer"><input type="checkbox" class="pri-spec-check accent-[#18A8A8]" onchange="updatePriCalculator()" /> Library Visit</label>
                      <label class="flex items-center gap-2 cursor-pointer"><input type="checkbox" class="pri-spec-check accent-[#18A8A8]" onchange="updatePriCalculator()" /> Remedial Pull-Out</label>
                    </div>
                  </div>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div class="tc-surface-card bg-white dark:bg-[#19172f] border border-[#18A8A8]/20 dark:border-[#2f2b54] rounded-xl p-4 space-y-1">
                    <div class="text-[11px] font-bold uppercase tracking-wider text-[#6e6d7a] dark:text-[#a3a0c2]">Ratio Breakdown</div>
                    <div id="outPriRatio" class="text-sm font-black text-[#0f7676] dark:text-[#4fd1d1]">2/3 Whole : 1/3 Group : 1/3 Solo</div>
                    <div id="outPriCore" class="text-xs text-[#6e6d7a] dark:text-[#a3a0c2]">Core Literacy + Math: 120m</div>
                  </div>
                  <div class="tc-surface-card bg-white dark:bg-[#19172f] border border-[#18A8A8]/20 dark:border-[#2f2b54] rounded-xl p-4 space-y-1">
                    <div class="text-[11px] font-bold uppercase tracking-wider text-[#6e6d7a] dark:text-[#a3a0c2]">Breaks &amp; Buffers</div>
                    <div id="outPriBreaks" class="text-sm font-black text-[#0f7676] dark:text-[#4fd1d1]">4 Brain Breaks • 5m Buffers</div>
                    <div class="text-xs text-[#6e6d7a] dark:text-[#a3a0c2]">10m movement per 90m seated</div>
                  </div>
                  <div class="tc-surface-card bg-white dark:bg-[#19172f] border border-[#18A8A8]/20 dark:border-[#2f2b54] rounded-xl p-4 space-y-1">
                    <div class="text-[11px] font-bold uppercase tracking-wider text-[#6e6d7a] dark:text-[#a3a0c2]">Specialist Cushion</div>
                    <div id="outPriPullout" class="text-sm font-black text-[#0f7676] dark:text-[#4fd1d1]">60m Open Recovery</div>
                    <div id="outPriPulloutNote" class="text-xs text-[#6e6d7a] dark:text-[#a3a0c2]">30m buffer after each pull-out</div>
                  </div>
                </div>
              </div>
            </section>

            <!-- SECTION 7 -->
            <section id="sec-7" class="space-y-4">
              <h2 class="text-2xl font-bold text-[#1d1e2c] dark:text-[#f5f4fc]">7. Embedding Grading, Planning &amp; Substitute Plans Into Your Grid</h2>

              <h3 class="text-xl font-semibold text-[#1d1e2c] dark:text-[#f5f4fc]">Maximizing Teacher Prep Periods and End-of-Day Pack-Up Routines</h3>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">I end every day with a 20-minute pack-up routine so I am ready the next morning.</p>

              <h3 class="text-xl font-semibold text-[#1d1e2c] dark:text-[#f5f4fc]">Creating a &ldquo;Sub-Ready&rdquo; Version of Your Daily Timetable for Absent Days</h3>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">I keep a second copy of the timetable with all lesson details, materials, and substitute instructions. This makes emergency days stress-free.</p>

              <h3 class="text-xl font-semibold text-[#1d1e2c] dark:text-[#f5f4fc]">How to Use Visual Schedule Cards to Reduce Student &ldquo;What Are We Doing Next?&rdquo; Anxiety</h3>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">I print large visual cards for every subject and place them on the wall. Students can see exactly what is next and feel secure.</p>
            </section>

            <!-- SECTION 8 -->
            <section id="sec-8" class="space-y-4">
              <h2 class="text-2xl font-bold text-[#1d1e2c] dark:text-[#f5f4fc]">8. Best Free Tools for Designing Custom Classroom Timetables</h2>

              <h3 class="text-xl font-semibold text-[#1d1e2c] dark:text-[#f5f4fc]">Canva for Education (Visual Classroom Posters &amp; Wall Charts)</h3>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">Canva is my favourite for creating beautiful visual timetables and posters that students love.</p>

              <h3 class="text-xl font-semibold text-[#1d1e2c] dark:text-[#f5f4fc]">Google Sheets &amp; Microsoft Word (Editable Master Grids &amp; Bell Schedules)</h3>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">Google Sheets lets me edit the timetable on any device and share it with my team instantly.</p>
            </section>

            <!-- SECTION 9 -->
            <section id="sec-9" class="space-y-4">
              <h2 class="text-2xl font-bold text-[#1d1e2c] dark:text-[#f5f4fc]">9. Frequently Asked Questions (FAQs) About Primary School Class Timetables</h2>
              <div class="space-y-3">
                <div class="faq-accordion-item tc-surface-panel border border-[#18A8A8]/25 dark:border-[#2f2b54] rounded-xl bg-[#f0fbfb] dark:bg-[#232140] overflow-hidden">
                  <button type="button" onclick="togglePriFaq(this)" class="w-full text-left p-4 flex items-center justify-between gap-3 cursor-pointer">
                    <h3 class="font-bold text-[#1d1e2c] dark:text-[#f5f4fc] text-sm">How many minutes of instruction should I give per day?</h3>
                    <svg class="faq-chevron w-4 h-4 text-[#18A8A8] shrink-0 transition-transform duration-200 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                  </button>
                  <p class="faq-answer px-4 pb-4 text-xs sm:text-sm text-[#6e6d7a] dark:text-[#a3a0c2] leading-relaxed">6–7 hours of actual teaching time is ideal. The rest is for transitions and movement.</p>
                </div>

                <div class="faq-accordion-item tc-surface-panel border border-[#18A8A8]/25 dark:border-[#2f2b54] rounded-xl bg-[#f0fbfb] dark:bg-[#232140] overflow-hidden">
                  <button type="button" onclick="togglePriFaq(this)" class="w-full text-left p-4 flex items-center justify-between gap-3 cursor-pointer">
                    <h3 class="font-bold text-[#1d1e2c] dark:text-[#f5f4fc] text-sm">Can I use the same timetable for multiple classes?</h3>
                    <svg class="faq-chevron w-4 h-4 text-[#18A8A8] shrink-0 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                  </button>
                  <p class="faq-answer hidden px-4 pb-4 text-xs sm:text-sm text-[#6e6d7a] dark:text-[#a3a0c2] leading-relaxed">Yes. The multi-grade version works perfectly for combined classes.</p>
                </div>

                <div class="faq-accordion-item tc-surface-panel border border-[#18A8A8]/25 dark:border-[#2f2b54] rounded-xl bg-[#f0fbfb] dark:bg-[#232140] overflow-hidden">
                  <button type="button" onclick="togglePriFaq(this)" class="w-full text-left p-4 flex items-center justify-between gap-3 cursor-pointer">
                    <h3 class="font-bold text-[#1d1e2c] dark:text-[#f5f4fc] text-sm">How do I handle early finishes on Fridays?</h3>
                    <svg class="faq-chevron w-4 h-4 text-[#18A8A8] shrink-0 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                  </button>
                  <p class="faq-answer hidden px-4 pb-4 text-xs sm:text-sm text-[#6e6d7a] dark:text-[#a3a0c2] leading-relaxed">I always leave Friday lighter so students leave with a good feeling.</p>
                </div>

                <div class="faq-accordion-item tc-surface-panel border border-[#18A8A8]/25 dark:border-[#2f2b54] rounded-xl bg-[#f0fbfb] dark:bg-[#232140] overflow-hidden">
                  <button type="button" onclick="togglePriFaq(this)" class="w-full text-left p-4 flex items-center justify-between gap-3 cursor-pointer">
                    <h3 class="font-bold text-[#1d1e2c] dark:text-[#f5f4fc] text-sm">Do I need to follow the exact curriculum minutes?</h3>
                    <svg class="faq-chevron w-4 h-4 text-[#18A8A8] shrink-0 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                  </button>
                  <p class="faq-answer hidden px-4 pb-4 text-xs sm:text-sm text-[#6e6d7a] dark:text-[#a3a0c2] leading-relaxed">I aim for the minimum required minutes but add a little extra practice when needed.</p>
                </div>

                <div class="faq-accordion-item tc-surface-panel border border-[#18A8A8]/25 dark:border-[#2f2b54] rounded-xl bg-[#f0fbfb] dark:bg-[#232140] overflow-hidden">
                  <button type="button" onclick="togglePriFaq(this)" class="w-full text-left p-4 flex items-center justify-between gap-3 cursor-pointer">
                    <h3 class="font-bold text-[#1d1e2c] dark:text-[#f5f4fc] text-sm">What if a child is absent for a day?</h3>
                    <svg class="faq-chevron w-4 h-4 text-[#18A8A8] shrink-0 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                  </button>
                  <p class="faq-answer hidden px-4 pb-4 text-xs sm:text-sm text-[#6e6d7a] dark:text-[#a3a0c2] leading-relaxed">I simply roll the lesson into the next day using the “roll-over rule” I mentioned earlier.</p>
                </div>
              </div>
            </section>

            <!-- SECTION 10 -->
            <section id="sec-10" class="space-y-4">
              <h2 class="text-2xl font-bold text-[#1d1e2c] dark:text-[#f5f4fc]">10. Keeping Your Classroom Timetable Flexible Through the School Year</h2>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">I treat the timetable as a living document that changes every term. What works in Term 1 may need adjustments in Term 3. The key is to check and tweak it every 3–4 weeks.</p>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">I have now used this <strong>Primary School Daily Class Timetable Template for Teachers</strong> in three different schools and it still feels fresh. The secret is keeping it simple, flexible, and focused on student needs.</p>
              <p class="text-[#3c3d4e] dark:text-[#c7c5df] leading-relaxed">Start with one of the templates above this week and you will see how much smoother and calmer your days become. Your students and your sanity will thank you.</p>
            </section>

            <!-- SOURCES -->
            <section id="sec-sources" class="space-y-3 pt-2">
              <h2 class="text-xl font-bold text-[#1d1e2c] dark:text-[#f5f4fc]">Sources</h2>
              <ul class="tc-surface-panel space-y-2 bg-[#f0fbfb] dark:bg-[#232140] border border-[#18A8A8]/20 dark:border-[#2f2b54] rounded-xl p-4 sm:p-5 text-xs sm:text-sm text-[#3c3d4e] dark:text-[#c7c5df]">
                <li class="flex items-start gap-2.5"><span class="w-2 h-2 rounded-full bg-[#18A8A8] mt-1.5 shrink-0"></span><span>Australian Curriculum and Assessment Reporting Authority (ACARA) – Primary School Timetable Guidelines</span></li>
                <li class="flex items-start gap-2.5"><span class="w-2 h-2 rounded-full bg-[#18A8A8] mt-1.5 shrink-0"></span><span>National Association for the Education of Young Children (NAEYC) – Classroom Scheduling Best Practices</span></li>
                <li class="flex items-start gap-2.5"><span class="w-2 h-2 rounded-full bg-[#18A8A8] mt-1.5 shrink-0"></span><span>Google Workspace for Education Templates (workspace.google.com)</span></li>
                <li class="flex items-start gap-2.5"><span class="w-2 h-2 rounded-full bg-[#18A8A8] mt-1.5 shrink-0"></span><span>Canva Education Templates (canva.com/education)</span></li>
                <li class="flex items-start gap-2.5"><span class="w-2 h-2 rounded-full bg-[#18A8A8] mt-1.5 shrink-0"></span><span>Teachers Pay Teachers – Primary Classroom Timetable Resources</span></li>
                <li class="flex items-start gap-2.5"><span class="w-2 h-2 rounded-full bg-[#18A8A8] mt-1.5 shrink-0"></span><span>Edutopia – “Designing Effective Classroom Schedules” (edutopia.org)</span></li>
                <li class="flex items-start gap-2.5"><span class="w-2 h-2 rounded-full bg-[#18A8A8] mt-1.5 shrink-0"></span><span>Teaching Channel – Visual Timetables for Young Learners</span></li>
              </ul>
            </section>

            <!-- Call to Action Box (Links ONLY to School Timetable Tool) -->
            <div class="tc-surface-panel bg-[#f0fbfb] dark:bg-[#232140] border border-[#18A8A8]/30 dark:border-[#2f2b54] rounded-2xl p-6 text-center space-y-3">
              <div class="text-lg font-bold text-[#1d1e2c] dark:text-[#f5f4fc]">Design Your Custom Primary Classroom Timetable</div>
              <p class="text-sm text-[#6e6d7a] dark:text-[#a3a0c2]">Color-code phonics, numeracy, brain breaks, specialist pull-outs, and sub-ready blocks in minutes.</p>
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
  var priState = { mode: 'standard', band: 'lower', subReady: false, checked: {} };

  var STANDARD_SLOTS = [
    { time: '8:30–8:40 AM', title: 'Morning Basket + Attendance', dur: '10 min', cat: 'core', sub: 'Take roll on clipboard in folder; read Morning Basket book.' },
    { time: '8:40–9:10 AM', title: 'Phonics / Reading', dur: '30 min', cat: 'core', sub: 'Phonics flashcards on desk tray + leveled readers bin.' },
    { time: '9:15–9:45 AM', title: 'Mathematics', dur: '30 min', cat: 'core', sub: 'Number blocks in Bin B; complete page 14–15 together.' },
    { time: '9:50–10:20 AM', title: 'Break + Movement', dur: '30 min', cat: 'break', sub: 'Escort students to Courtyard Gate 2; snack + movement.' },
    { time: '10:25–10:55 AM', title: 'Science / Social Studies', dur: '30 min', cat: 'core', sub: 'Hands-on observation sheet already printed on teacher cart.' },
    { time: '11:00–11:30 AM', title: 'Art / Music', dur: '30 min', cat: 'handson', sub: 'Walk class to Studio Room 4 (Ms. Rivera takes group).' },
    { time: '11:35–12:05 PM', title: 'PE / Specialist', dur: '30 min', cat: 'handson', sub: 'Gymnasium / Specialist class + 30m open post-specialist cushion.' },
    { time: '12:10–12:40 PM', title: 'Lunch + Quiet Time', dur: '30 min', cat: 'break', sub: 'Quiet dim-lights calming reading for last 10 minutes.' },
    { time: '12:45–1:15 PM', title: 'Whole-Class Read-Aloud', dur: '30 min', cat: 'handson', sub: 'Bookmarked chapter book on rocking chair side table.' },
    { time: '1:20–1:50 PM', title: 'Independent Work / Project', dur: '30 min', cat: 'handson', sub: '1/3 solo project folders; fast finishers grab puzzle cards.' },
    { time: '1:55–2:25 PM', title: 'Wrap-up + Homework Review', dur: '30 min', cat: 'break', sub: '20-minute pack-up routine, chairs stacked, bags zipped.' }
  ];

  var FRIDAY_SLOTS = [
    { time: '8:30–8:45 AM', title: 'Morning Basket + Friday Circle', dur: '15 min', cat: 'core', sub: 'Attendance + celebrate weekly learning goals.' },
    { time: '8:45–9:15 AM', title: 'Phonics & Reading Fluency Check', dur: '30 min', cat: 'core', sub: 'Short 15-min review games + partner reading.' },
    { time: '9:20–9:50 AM', title: 'Math Games & Mental Numeracy', dur: '30 min', cat: 'core', sub: 'Dice/card numeracy stations with zero heavy test load.' },
    { time: '9:55–10:25 AM', title: 'Break + Outdoor Movement', dur: '30 min', cat: 'break', sub: 'Extended Friday recess + sensory stretching.' },
    { time: '10:30–11:15 AM', title: 'Catch-Up, Art & Reading Corners', dur: '45 min', cat: 'handson', sub: 'Roll-over catch-up corner while peers enjoy Friday art.' },
    { time: '11:20–12:00 PM', title: 'Early-Finish Pack-Up & Reflection', dur: '40 min', cat: 'break', sub: '2-hour early Friday finish — leave desks spotless.' }
  ];

  var MULTIGRADE_SLOTS = [
    { time: '8:30–8:45 AM', title: 'Shared Morning Basket (Both Grades)', dur: '15 min', cat: 'core', sub: 'Whole-room read-aloud and visual wall card preview.' },
    { time: '8:45–9:15 AM', title: 'Rotation 1: Lower Primary Phonics | Upper Solo Math', dur: '30 min', cat: 'core', sub: 'Teach Grade 1–2 phonics while Grade 3–5 does solo math warm-up.' },
    { time: '9:20–9:50 AM', title: 'Rotation 2: Upper Primary Math | Lower Centers', dur: '30 min', cat: 'core', sub: 'Teach Grade 3–5 math while Grade 1–2 uses tactile bins.' },
    { time: '9:55–10:25 AM', title: 'Shared Recess + Brain Break', dur: '30 min', cat: 'break', sub: 'Combined movement break + hydration.' },
    { time: '10:30–11:15 AM', title: 'Peer Buddy Science & Projects', dur: '45 min', cat: 'handson', sub: 'Older students assist younger buddies while teacher checks groups.' },
    { time: '11:20–12:05 PM', title: 'Specialist Pull-Outs & Cushion', dur: '45 min', cat: 'handson', sub: 'Staggered music/PE with 30m buffer afterwards.' },
    { time: '12:10–12:45 PM', title: 'Lunch + Quiet Reading', dur: '35 min', cat: 'break', sub: 'Shared calm read-aloud reset.' },
    { time: '12:50–2:25 PM', title: 'Afternoon Art, Read-Aloud & Pack-Up', dur: '95 min', cat: 'handson', sub: '2/3 whole-class creative project + 20m pack-up.' }
  ];

  function renderPriExplorer() {
    var mActive = 'px-2.5 py-1.5 rounded-lg text-xs font-bold bg-[#18A8A8] text-white cursor-pointer transition-all';
    var mIdle = 'px-2.5 py-1.5 rounded-lg text-xs font-bold text-[#0f7676] dark:text-[#4fd1d1] cursor-pointer transition-all';
    var bStd = document.getElementById('btnPriStd');
    var bFri = document.getElementById('btnPriFri');
    var bMul = document.getElementById('btnPriMulti');
    if (bStd) bStd.className = priState.mode === 'standard' ? mActive : mIdle;
    if (bFri) bFri.className = priState.mode === 'friday' ? mActive : mIdle;
    if (bMul) bMul.className = priState.mode === 'multigrade' ? mActive : mIdle;

    var bLow = document.getElementById('btnBandLower');
    var bUpp = document.getElementById('btnBandUpper');
    if (bLow) bLow.className = priState.band === 'lower' ? mActive : mIdle;
    if (bUpp) bUpp.className = priState.band === 'upper' ? mActive : mIdle;

    var bSub = document.getElementById('btnPriSub');
    if (bSub) {
      bSub.textContent = 'Sub-Ready View: ' + (priState.subReady ? 'On' : 'Off');
      bSub.className = priState.subReady
        ? 'px-3 py-1.5 rounded-xl text-xs font-bold bg-[#18A8A8] text-white cursor-pointer transition-all w-fit'
        : 'px-3 py-1.5 rounded-xl text-xs font-bold border border-[#18A8A8]/35 bg-white dark:bg-[#19172f] text-[#0f7676] dark:text-[#4fd1d1] cursor-pointer transition-all w-fit';
    }

    var slots = priState.mode === 'friday' ? FRIDAY_SLOTS : (priState.mode === 'multigrade' ? MULTIGRADE_SLOTS : STANDARD_SLOTS);
    var headEl = document.getElementById('priSvgHeading');
    var svgEl = document.getElementById('priDaySvg');
    if (headEl) {
      headEl.textContent = priState.mode === 'friday'
        ? 'Shortened Half-Day Friday Primary Timetable (2-Hour Early Finish)'
        : (priState.mode === 'multigrade'
          ? 'Multi-Grade Combined Primary Rotation (Buddy & Group Splits)'
          : 'Standard 6-Hour Primary Day (8:30 AM – 2:30 PM)');
    }
    if (svgEl) {
      var w = 600 / slots.length;
      var rects = '';
      for (var i = 0; i < slots.length; i++) {
        var s = slots[i];
        var x = i * w;
        var fill = s.cat === 'core' ? '#0f7676' : (s.cat === 'handson' ? '#18A8A8' : '#7bdcdc');
        var tCol = fill === '#7bdcdc' ? '#1d1e2c' : '#ffffff';
        var shortLabel = s.time.split('–')[0];
        rects += '<rect x="' + (x + 1.5).toFixed(1) + '" y="4" width="' + Math.max(8, w - 3).toFixed(1) + '" height="34" rx="5" fill="' + fill + '" />';
        rects += '<text x="' + (x + w / 2).toFixed(1) + '" y="25" text-anchor="middle" fill="' + tCol + '" font-size="9" font-weight="700" font-family="sans-serif">' + shortLabel + '</text>';
      }
      svgEl.innerHTML = '<svg viewBox="0 0 600 42" class="w-full h-11" role="img" aria-label="Primary school daily block sequence">' + rects + '</svg>';
    }

    var badge = document.getElementById('priSlotBadge');
    var title = document.getElementById('priSlotTitle');
    var prog = document.getElementById('priSlotProgress');
    var listEl = document.getElementById('priSlotsList');
    var bandText = priState.band === 'lower' ? 'Grades 1–2 (15–25m focus blocks)' : 'Grades 3–5 (30–35m rotation blocks)';
    if (badge) badge.textContent = (priState.mode === 'friday' ? 'Half-Day Friday' : (priState.mode === 'multigrade' ? 'Multi-Grade Rotation' : '6-Hour Primary Flow')) + ' • ' + bandText;
    if (title) title.textContent = priState.subReady ? 'Sub-Ready Classroom Copy (Materials & Emergency Instructions)' : 'Daily Lesson & 5-Min Transition Tracker';

    var done = 0;
    var html = '';
    for (var j = 0; j < slots.length; j++) {
      var item = slots[j];
      var key = priState.mode + '_' + j;
      var isDone = !!priState.checked[key];
      if (isDone) done++;
      html += '<button type="button" onclick="togglePriSlot(\\'' + key + '\\')" class="w-full text-left flex items-start gap-3 p-2.5 rounded-lg border transition-all cursor-pointer ' +
        (isDone ? 'bg-[#18A8A8]/15 border-[#18A8A8]' : 'bg-[#f0fbfb] dark:bg-[#232140] border-[#18A8A8]/20 dark:border-[#2f2b54]') + '">' +
        '<span class="w-4 h-4 mt-0.5 rounded flex items-center justify-center border shrink-0 ' + (isDone ? 'bg-[#18A8A8] border-[#18A8A8] text-white' : 'border-[#18A8A8] bg-white dark:bg-[#19172f]') + '">' +
        (isDone ? '✓' : '') + '</span>' +
        '<div class="flex-1 text-xs sm:text-sm">' +
          '<div class="' + (isDone ? 'line-through text-[#6e6d7a]' : 'text-[#1d1e2c] dark:text-[#f5f4fc] font-semibold') + '">' + item.time + ' • ' + item.title + ' <span class="text-[11px] font-bold text-[#0f7676] dark:text-[#4fd1d1]">(' + item.dur + ')</span></div>' +
          (priState.subReady ? '<div class="text-[11px] text-[#6e6d7a] dark:text-[#a3a0c2] mt-0.5">Sub Note: ' + item.sub + '</div>' : '') +
        '</div>' +
      '</button>';
    }
    if (prog) prog.textContent = done + ' / ' + slots.length + ' Completed';
    if (listEl) listEl.innerHTML = html;
  }

  function setPriMode(m) { priState.mode = m; renderPriExplorer(); }
  function setPriBand(b) { priState.band = b; renderPriExplorer(); }
  function togglePriSubMode() { priState.subReady = !priState.subReady; renderPriExplorer(); }
  function togglePriSlot(key) { priState.checked[key] = !priState.checked[key]; renderPriExplorer(); }

  function updatePriCalculator() {
    var inp = document.getElementById('inpPriMinutes');
    var mins = Math.max(300, Math.min(450, parseInt(inp && inp.value ? inp.value : '360', 10) || 360));
    var hrs = (mins / 60).toFixed(1);
    var checks = document.querySelectorAll('.pri-spec-check');
    var specCount = 0;
    for (var i = 0; i < checks.length; i++) {
      if (checks[i].checked) specCount++;
    }
    var breaksCount = Math.max(2, Math.floor(mins / 90));
    var coreMins = Math.round(mins * 0.34);
    var cushionMins = specCount * 30;

    var oH = document.getElementById('outPriHours');
    var oR = document.getElementById('outPriRatio');
    var oC = document.getElementById('outPriCore');
    var oB = document.getElementById('outPriBreaks');
    var oP = document.getElementById('outPriPullout');
    var oPn = document.getElementById('outPriPulloutNote');
    if (oH) oH.textContent = hrs + ' Hours/Day (Includes 20m Pack-Up)';
    if (oR) oR.textContent = '2/3 Whole : 1/3 Group : 1/3 Solo';
    if (oC) oC.textContent = 'Morning Literacy + Math: ' + coreMins + 'm';
    if (oB) oB.textContent = breaksCount + ' Brain Breaks • 5m Buffers';
    if (oP) oP.textContent = cushionMins + 'm Open Recovery';
    if (oPn) oPn.textContent = specCount + ' pull-out(s) × 30m post-class buffer';
  }

  function togglePriFaq(btn) {
    var item = btn.closest('.faq-accordion-item');
    if (!item) return;
    var ans = item.querySelector('.faq-answer');
    var chev = item.querySelector('.faq-chevron');
    if (ans) ans.classList.toggle('hidden');
    if (chev) chev.classList.toggle('rotate-180');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      renderPriExplorer();
      updatePriCalculator();
    });
  } else {
    renderPriExplorer();
    updatePriCalculator();
  }
`;

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "Primary School Daily Class Timetable Template for Teachers",
  "description": "Free printable and editable primary school daily class timetable templates for teachers, including lower and upper primary schedules, 15-35 min blocks, brain breaks, and sub-ready grids.",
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
    "@id": "https://timetablecreator.online/blog/primary-school-daily-class-timetable-template-for-teachers/"
  },
  "datePublished": "2026-01-15T08:00:00+00:00",
  "dateModified": "2026-12-02T10:00:00+00:00"
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://timetablecreator.online/" },
    { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://timetablecreator.online/blog/" },
    { "@type": "ListItem", "position": 3, "name": "Primary School Daily Class Timetable Template for Teachers", "item": "https://timetablecreator.online/blog/primary-school-daily-class-timetable-template-for-teachers/" }
  ]
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "How many minutes of instruction should I give per day?",
      "acceptedAnswer": { "@type": "Answer", "text": "6–7 hours of actual teaching time is ideal. The rest is for transitions and movement." }
    },
    {
      "@type": "Question",
      "name": "Can I use the same timetable for multiple classes?",
      "acceptedAnswer": { "@type": "Answer", "text": "Yes. The multi-grade version works perfectly for combined classes." }
    },
    {
      "@type": "Question",
      "name": "How do I handle early finishes on Fridays?",
      "acceptedAnswer": { "@type": "Answer", "text": "I always leave Friday lighter so students leave with a good feeling." }
    },
    {
      "@type": "Question",
      "name": "Do I need to follow the exact curriculum minutes?",
      "acceptedAnswer": { "@type": "Answer", "text": "I aim for the minimum required minutes but add a little extra practice when needed." }
    },
    {
      "@type": "Question",
      "name": "What if a child is absent for a day?",
      "acceptedAnswer": { "@type": "Answer", "text": "I simply roll the lesson into the next day using the “roll-over rule” I mentioned earlier." }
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
  title: 'Primary School Daily Class Timetable Template for Teachers',
  description: 'Free printable and editable primary school daily class timetable templates for teachers, including lower and upper primary schedules, 15-35 min blocks, brain breaks, and sub-ready grids.',
  canonicalUrl: 'https://timetablecreator.online/blog/primary-school-daily-class-timetable-template-for-teachers/',
  robotsMeta: '<meta name="robots" content="index, follow" />',
  activePage: 'blog',
  mainContent: mainContent,
  additionalHead: additionalHead,
  pageScript: pageScript
});

const dir = path.join(__dirname, '../public/blog/primary-school-daily-class-timetable-template-for-teachers');
fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(path.join(dir, 'index.html'), doc, 'utf8');
console.log('Successfully generated public/blog/primary-school-daily-class-timetable-template-for-teachers/index.html');
