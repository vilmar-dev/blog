
// Mobile navigation
const menuToggle = document.querySelector('#menuToggle');
const nav = document.querySelector('#nav');
const navLinks = [...document.querySelectorAll('.nav-link')];

menuToggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');

  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute(
    'aria-label',
    isOpen ? 'Close navigation' : 'Open navigation'
  );
});

// Close mobile menu after clicking a link
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

// Scroll progress bar
const progressBar = document.querySelector('#progressBar');

function updateProgress() {
  const scrollable =
    document.documentElement.scrollHeight - window.innerHeight;

  const progress = scrollable > 0
    ? (window.scrollY / scrollable) * 100
    : 0;

  progressBar.style.width = `${progress}%`;
}

window.addEventListener('scroll', updateProgress, {
  passive: true
});

updateProgress();

// Scroll reveal animations
const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
console.log("


fullname=: VilmarJr Ammasi;
Age=22
School=Aisat College Dasmariñas
Course = Bachelor of Science in Computer Science
Expected Graduaation = April,2026 
Location = Baranggay 105 Tondo Manila 
Short personal introduction = Good day! My name is Vilmar, and I am an aspiring Full-Stack Developer with hands-on experience in developing web applications and converting them into mobile applications. I have practical knowledge of frontend and backend development, particularly using Next.js, React, TypeScript, JavaScript, Tailwind CSS, Firebase, Supabase, and PostgreSQL.

I enjoy building functional, responsive, and user-friendly applications that address real-world problems. I am passionate about technology, continuously learning new tools, and improving my development skills. I consider myself a motivated and adaptable individual who enjoys solving problems, exploring new ideas, and taking on challenges.

What motivated You to take Computer Science = Ever since I was a kid, I have always been interested in computers, solving problems, and figuring out how things work. I enjoyed doing things on my own, especially wiring, assembling, troubleshooting, and building something from scratch. However, I didn't know exactly what I wanted to become in the future.

When I entered Senior High School, I chose the ICT strand because I wanted to improve my technical skills and explore my interest in technology. During our TESDA Computer Systems Servicing (CSS) training, I realized that I genuinely enjoyed troubleshooting and working with computers. While others found some activities challenging, I found myself excited to learn and solve problems. That was when I realized that this was the path I wanted to pursue.

After graduating, I decided to take Bachelor of Science in Computer Science, not only because of my teachers' encouragement but also because I genuinely love what I do. Until now, I continue to explore, learn new technologies, and challenge myself to build something meaningful.

I believe that technology never stops evolving, and neither should I.
What are your strength as a student? = One of my greatest strengths as a student is my ability to learn independently and solve problems. I am curious, adaptable, and willing to take on challenges. I don't easily give up when things get difficult because I see challenges as opportunities to learn and improve. I am also passionate about exploring new technologies and continuously developing my skills.


1st Year Experience: 

What school year did you start? =School year 2023



What programming languages did you first learn?= java,Html,Css and Jvascript



What subjects or topics did you study?= Fundamentals of programming



What activities or projects did you complete?= Calculator,Eye Test program, Toss Coin Game



What was your biggest challenge? = One of my biggest challenges in programming is having limited hardware resources. My current device is quite slow, even when running simple programs, which sometimes affects my productivity and interrupts my workflow. When working on projects, I experience delays during development, testing, and execution. It can be frustrating, especially when I have ideas I want to turn into reality but my device struggles to keep up. However, I see this as a challenge that teaches me to be resourceful, patient, and creative in finding ways to work around my limitations. Despite this, I continue learning, experimenting, and doing my best with the resources I have.



What important lesson did you learn?= One of the most important lessons I learned during my first year is that having limited resources, especially devices, should never stop me from learning and improving. I realized that I don't need the most expensive or powerful computer to start building something or developing my skills. What matters most is my willingness to learn, my patience, and my determination to keep going despite the challenges.

There will always be limitations, but those limitations should not define what I can achieve. I believe that progress doesn't happen overnight. As long as I learn something new every day and become better than the person I was yesterday, that is already a meaningful achievement. For me, the real competition is not against other people, but against my own skills and abilities from yesterday.



Do you have 1–2 pictures from your first year? yes i have just leave the img placeholder blank i will be the one who will put a pictur later on 



2nd Year experience

What programming languages or technologies did you learn? advance javacript,html5 tailwind css and Visual Basic  i also learn the Java Awt 



What major subjects did you take?= dont include this one



Did you develop any projects? Throughout my journey in Computer Science, I have worked on different projects that helped me improve my programming skills and gain practical experience. Some of the projects I developed include a Snake Game, an Online Palengke Point of Sale (POS) System, and backend architectures for small client projects.

These projects allowed me to explore different areas of development, from creating interactive applications and designing user interfaces to handling databases, backend logic, and system functionality. I also learned how to approach problems, troubleshoot errors, and turn ideas into working applications.

More importantly, working on these projects helped me understand that programming is not just about writing code. It is about finding solutions, understanding users' needs, and creating something useful. Each project gives me a new opportunity to learn, experiment, and become a better developer.





Did you work with classmates on group projects? = Yes, I have participated in several group projects, but I usually prefer handling the coding part independently. I enjoy writing and organizing the code myself because it allows me to understand every part of the system, from its structure to its functionality. I also find it easier to troubleshoot errors and maintain consistency when I am familiar with the entire codebase.

It's not that I don't like working with others. I simply feel more comfortable taking responsibility for the development process, especially when it comes to programming. However, I also understand that collaboration is an important skill in the industry. I am still learning how to work with other developers, share responsibilities, and accept different approaches to solving problems.



What was your most memorable experience? One of my most memorable experiences was when I started gaining recognition beyond my own section because of my programming skills. Students from other sections began approaching and hiring me to develop their programming projects. What made it more meaningful was receiving positive feedback from them and knowing that they were satisfied with my work.

Eventually, through their recommendations, I started receiving project inquiries from students outside our school, particularly from AMA Manila and TUP Manila. It was a rewarding experience because I never expected that something I genuinely enjoyed doing would open opportunities beyond my own circle.

For me, it was more than just earning from programming. It gave me confidence, helped me recognize my potential, and motivated me to keep improving my skills. It also taught me that good work speaks for itself, and sometimes, the best opportunities come from people who believe in what you can do.



What challenges did you encounter? =
One of the biggest challenges I have faced throughout my programming journey is having limited hardware resources. I am still using an older laptop with low RAM, which makes development difficult, especially when working with demanding applications and running multiple tools at once. There have been many times when I had to borrow a laptop from my cousin, uncle, or aunt just to continue working and finish my projects for clients on time.

Although it can be frustrating, especially when deadlines are approaching, I never allowed these limitations to stop me from pursuing what I love. Instead, I learned to become resourceful, patient, and creative in finding ways to get the job done.

I may not have the best equipment right now, but I make the most of what I have. For me, limitations should never be the reason to stop pursuing something I am passionate about.



What lesson did you learn? = The biggest lesson I learned is that having limited resources should never be a hindrance to growth. I realized that I don't need the latest or most powerful device to continue learning, building projects, and improving my skills. What matters most is my determination, creativity, and willingness to find solutions despite the challenges. My journey taught me that progress is not measured by the equipment you have but by how much you are willing to learn and improve. As long as I keep moving forward and become better every day, I know I am growing in the right direction.



Do you have 1–2 pictures? yes i have just leave it blank also




3rd year experience


What advanced programming subjects did you study? =  I started expanding my knowledge beyond frontend development by learning SQL, PostgreSQL,Reactjs ,NextJs,Typescript and backend architecture. I became more interested in understanding how databases work, how information is stored and managed, and how the frontend communicates with the backend. I also started exploring how to design and structure the server-side logic of applications. This helped me develop a better understanding of full-stack development and motivated me to build more complete, functional, and scalable applications.



Did you develop a major system or application? = Yes, I have also gained practical experience by developing systems for clients and taking on freelance web development projects. One of my experiences was working as a web developer for a coffee shop near AISAT College, where I was hired to develop a system for their business. I was also hired as a freelance and on-call web developer for a company based in Malabon, where I worked on developing its company website.

These opportunities allowed me to experience working with actual clients, understand business requirements, and turn their ideas into functional applications. More importantly, they helped me build confidence, improve my technical skills, and understand what it takes to work as a developer in a real-world environment.


What was your role in your group projects? my role in group project is Main Programer



What technologies, tools, or frameworks did you use? Technologies, Tools, and Frameworks Used:
- React – JavaScript library for building user interfaces.
- Next.js – React framework for building full-stack web applications.
- TypeScript – Programming language that adds static typing to JavaScript.
- Tailwind CSS – Utility-first CSS framework for styling responsive interfaces.



What was your biggest academic or technical challenge?  =  This year, one of my biggest achievements was finally being able to buy my own laptop using the money I earned from freelancing. Because of that, having limited devices is no longer my biggest challenge.

Instead, my current challenge is working with demanding clients who sometimes require technologies, frameworks, or programming languages that I am not yet familiar with. This pushes me outside my comfort zone because I have to study, explore, and learn new technologies to meet their expectations and project requirements.

Although it can be challenging, I see it as an opportunity to improve myself. Every project teaches me something new and helps me become more flexible as a developer. I realized that the more I challenge myself, the more I grow. Being a developer is not just about mastering one technology but also having the willingness to learn and adapt to new ones.


What achievement are you proud of? One of the achievements I am most proud of is being able to buy the things I want using my own hard-earned money. Through freelancing and taking on programming projects, I started earning independently and becoming more financially responsible. It may seem like a simple achievement to others, but for me, it means a lot because I know how much effort, time, and hard work it took to get here. It reminds me that the skills I am developing are not only helping me grow as a programmer but also allowing me to enjoy the results of my hard work.



What lesson did you learn? = The biggest lesson I learned is that growth comes from consistency, patience, and the willingness to learn. I realized that limitations, whether it's having an old laptop, facing difficult projects, or working with unfamiliar technologies, should never stop me from pursuing my goals. Every challenge teaches me something valuable. I also learned that hard work pays off, and seeing myself buy things using my own earnings reminds me that every small step and effort is worth it. Most importantly, I learned to never stop improving because there will always be something new to learn.



Do you have 1–2 pictures? leave it blank 


OJT EXPERIENCE



Company name: Macrologic Diversified Technologies inc.



Company address:  Molino III bacoor cavite



Department or assigned section:IT Department



OJT starting date: June 1 2026



OJT ending date:July 21 2026



Required internship hours: 500 hours



Actual completed hours: 500 hours



Name of your supervisor (optional): Dont incude this


OJT Day 1 – First Impressions
- What happened on your first day?
more on orientation about what i need to do and Tech Stack i will use
- Who welcomed or oriented you?
Whole IT depatement 
- What were your first assignments?
familiarize in the tech stack of the legacy code and read the 3 documentaion of 3 company website
- How did you feel?
Feel nervouse and overwhelmed 


OJT Work Experience – Learning by Doing
- What tasks were assigned to you?
add additional page on 3 company website, and organize the database
- What computer programs, software, or tools did you use?
i use vscode and wordpress and SvelteKit
- Did you do programming, troubleshooting, documentation, encoding, networking, or other tasks?
yes always hardcoding
- What was your most memorable experience?
One of my most unforgettable experiences as a developer was when I accidentally deleted a database while working on a company website. I tried using Ctrl + Z to undo it, but unfortunately, it didn't work. As a result, the company website went down for almost an hour. I was extremely nervous because I thought I had made a mistake that could cost me my job, and I was worried about what my supervisor and CEO would say.

Thankfully, the company had a database backup, so we were able to recover the data and restore the website. It was definitely a stressful experience, but it taught me a very important lesson: always create backups, double-check before making major changes, and never underestimate the importance of data security. Since then, I've become more careful when handling databases, especially in production environments.

- What difficulties did you encounter?

One of the most difficult situations I experienced was during the company's audit days. Since interns were not allowed to handle the database, I sometimes had to pretend to be a regular employee because I was already involved in handling certain development tasks. It was a stressful situation because I had to be careful about how I presented my role while still making sure my responsibilities were completed. It taught me that working in a professional environment requires not only technical skills but also responsibility, honesty, and the ability to handle pressure. I also realized the importance of having clear roles and responsibilities, especially when dealing with sensitive company data.



OJT Final Days – Looking Back
- What skills did you develop?
One of the most important lessons I learned during my internship is that communication with your coworkers is just as important as technical skills. No matter how good you are at programming, you cannot always work alone. You need to communicate, ask questions, share ideas, and understand your team's needs. I realized that being a good developer is not just about writing code but also about building good relationships, working with others, and knowing how to communicate in a professional environment.

- What did you learn from your supervisor and coworkers?
One of the most valuable lessons I learned from my supervisor and coworkers is to never be afraid to ask questions, especially when dealing with something unfamiliar. They taught me that it's better to admit what you don't know than to pretend you understand everything. Asking questions is not a sign of weakness; it shows that you are willing to learn and improve. I realized that in a professional environment, honesty, humility, and the willingness to learn are just as important as technical skills.

- What accomplishment are you most proud of?
One of the accomplishments I am most proud of during my internship was being assigned to develop an Attendance Monitoring System for students and administrators, which I named InternLog.

The system is an installable web application that works on both Android and iOS devices. On the student side, users can view their daily attendance records and tap the "On Duty" button when they arrive. I also added a Flappy Bird game that I personally developed to make the student interface more engaging and enjoyable.

On the administrator side, they can approve pending accounts, monitor current and previous attendance records, manage student and intern information, and delete or update student accounts when necessary.

For the frontend, I used HTML, CSS, JavaScript, React, Next.js, and TypeScript. For the backend, I used Firebase for database management and authentication.

What makes this accomplishment even more meaningful to me is that the company is still using InternLog even after my internship ended. Knowing that something I developed continues to serve its purpose in an actual company makes me proud. It reminds me that programming is not just about writing code; it is about creating something useful that can make people's work easier.

- How did OJT change your perspective about working professionally?
My OJT experience changed my perspective on what it really means to work in the IT industry. Before, I thought being an IT professional was mostly about coding, solving problems, and working independently. But during my internship, I realized that it involves much more than that.

Working in a professional environment taught me to be flexible, adaptable, and open to learning new things. I also learned that not every problem has an easy solution, and sometimes you have to think outside the box, explore different approaches, and ask for help. Most importantly, I realized that working in IT is not a one-person job. Collaboration, communication, and teamwork are just as important as technical skills.

My biggest realization is that being a good IT professional is not just about how well you code, but also how well you adapt, communicate, and work with others to solve problems.



Contact information
These details will appear at the bottom of your website.
- Professional email address:
- GitHub profile link: https://github.com/vilmar-dev
- LinkedIn profile link www.linkedin.com/in/vilmar-ammasi-b28442345
- Facebook profile link https://www.facebook.com/vilmar.ammasi?rdid=BBttleYeuuEgVx9F&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1D6U6CLig3%2F#
- Personal portfolio link https://vilmar-dev.vercel.app/
    
    ");

document.querySelectorAll('.reveal').forEach(element => {
  revealObserver.observe(element);
});

// Active navigation highlighting
const sections = [
  ...document.querySelectorAll(
    '#home, #journey, #about, #contact'
  )
];

const sectionObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.classList.toggle(
            'active',
            link.getAttribute('href') === `#${entry.target.id}`
          );
        });
      }
    });
  },
  {
    rootMargin: '-35% 0px -55% 0px'
  }
);

sections.forEach(section => {
  sectionObserver.observe(section);
});

// Automatically display current year in footer
document.querySelector('#yearNow').textContent =
  new Date().getFullYear();
