import { useNavigate } from 'react-router-dom';
import SectionTitle from '../components/Portfolio/SectionTitle.jsx';
import SkillBadge from '../components/Portfolio/SkillBadge.jsx';
import ProjectCard from '../components/Portfolio/ProjectCard.jsx';

const skills = ['Python', 'C', 'C++', 'Java', 'HTML', 'CSS', 'JavaScript', 'ReactJS', 'DSA', 'OOP'];

const Portfolio = () => {
  const navigate = useNavigate();

  return (
    <section className="space-y-16 py-10" id="home">
      <div className="rounded-[2rem] bg-gradient-to-br from-emerald-100 via-white to-slate-100 p-10 shadow-soft">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] items-center">
            <div className="space-y-6">
              <p className="text-sm font-semibold uppercase tracking-[0.4em] text-emerald-600">Portfolio</p>
              <h1 className="text-5xl font-semibold leading-tight text-slate-900 sm:text-6xl">
                I’m Yamba Jahnavi — a B.Tech 2nd Year CSE Student specializing in Information Security.
              </h1>
              <p className="max-w-xl text-lg leading-8 text-slate-600 dark:text-slate-300">
                Passionate about building modern web applications, solving algorithmic challenges, and exploring secure design patterns in software.
              </p>
              <div className="flex flex-wrap gap-4">
                <button onClick={() => navigate('/foodwise')} className="btn-primary">View My Work</button>
                <button onClick={() => document.getElementById('projects').scrollIntoView({ behavior: 'smooth' })} className="btn-ghost">Explore Projects</button>
              </div>
            </div>
            <div className="rounded-[2rem] bg-white p-8 shadow-soft dark:bg-slate-900">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-600">Profile summary</p>
              <div className="mt-8 space-y-4">
                <div className="rounded-3xl bg-slate-50 p-5 dark:bg-slate-950">
                  <p className="text-sm text-slate-500 dark:text-slate-400">Education</p>
                  <p className="mt-2 font-semibold text-slate-900 dark:text-slate-100">B.Tech 2nd Year CSE</p>
                </div>
                <div className="rounded-3xl bg-slate-50 p-5 dark:bg-slate-950">
                  <p className="text-sm text-slate-500 dark:text-slate-400">Specialization</p>
                  <p className="mt-2 font-semibold text-slate-900 dark:text-slate-100">Information Security</p>
                </div>
                <div className="rounded-3xl bg-slate-50 p-5 dark:bg-slate-950">
                  <p className="text-sm text-slate-500 dark:text-slate-400">Focus</p>
                  <p className="mt-2 font-semibold text-slate-900 dark:text-slate-100">Web apps, secure systems, and DSA.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-10 xl:grid-cols-[0.9fr_0.8fr]">
        <div className="space-y-12">
          <div id="about" className="rounded-[2rem] bg-[var(--surface)] p-10 shadow-soft dark:bg-slate-900">
            <SectionTitle title="About me" subtitle="Introduction" />
            <p className="mt-6 text-base leading-8 text-slate-600 dark:text-slate-300">
              I’m a computer science student blending practical web development with a strong understanding of secure design. My interest lies in building polished user experiences while keeping data and workflows safe.
            </p>
            <p className="mt-4 text-base leading-8 text-slate-600 dark:text-slate-300">
              I enjoy working across front-end technologies, algorithms, and security concepts to deliver reliable applications.
            </p>
          </div>

          <div id="skills" className="rounded-[2rem] bg-[var(--surface)] p-10 shadow-soft dark:bg-slate-900">
            <SectionTitle title="Skills" subtitle="What I do" />
            <div className="mt-8 flex flex-wrap gap-3">
              {skills.map((skill) => (
                <SkillBadge key={skill} skill={skill} />
              ))}
            </div>
          </div>

          <div id="projects" className="rounded-[2rem] bg-[var(--surface)] p-10 shadow-soft dark:bg-slate-900">
            <SectionTitle title="Projects" subtitle="Latest work" />
            <div className="mt-8">
              <ProjectCard />
            </div>
          </div>
        </div>

          <div id="contact" className="rounded-[2rem] bg-[var(--surface)] p-10 shadow-soft dark:bg-slate-900">
          <SectionTitle title="Contact" subtitle="Get in touch" />
          <div className="mt-8 space-y-6">
            <div className="rounded-3xl bg-slate-50 p-6 dark:bg-slate-950">
              <p className="text-sm text-slate-500 dark:text-slate-400">Email</p>
              <p className="mt-3 text-lg font-semibold text-slate-900 dark:text-slate-100">yamba.jahnavi@example.com</p>
            </div>
            <div className="rounded-3xl bg-slate-50 p-6 dark:bg-slate-950">
              <p className="text-sm text-slate-500 dark:text-slate-400">Availability</p>
              <p className="mt-3 text-lg font-semibold text-slate-900 dark:text-slate-100">Open to internships and project collaborations.</p>
            </div>
            <div className="rounded-3xl bg-slate-50 p-6 dark:bg-slate-950">
              <p className="text-sm text-slate-500 dark:text-slate-400">Message</p>
              <p className="mt-3 text-base leading-7 text-slate-600 dark:text-slate-300">
                Reach out to discuss software development, security, or next-generation web applications.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
