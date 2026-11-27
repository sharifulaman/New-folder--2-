import type { IconType } from "react-icons";
import {
  SiBitbucket,
  SiC,
  SiCplusplus,
  SiCss,
  SiDart,
  SiDotnet,
  SiFigma,
  SiFlutter,
  SiGit,
  SiGithub,
  SiGitlab,
  SiGo,
  SiHtml5,
  SiJavascript,
  SiLinux,
  SiMikrotik,
  SiMysql,
  SiNestjs,
  SiNextdotjs,
  SiOpenjdk,
  SiPhp,
  SiPostgresql,
  SiPostman,
  SiPython,
  SiReact,
  SiTypescript,
  SiVite,
  SiVuedotjs,
} from "react-icons/si";
import { skillGroups, skills } from "../../data/profile";

const icons: Record<string, IconType> = {
  bitbucket: SiBitbucket,
  c: SiC,
  cpp: SiCplusplus,
  css: SiCss,
  dart: SiDart,
  dotnet: SiDotnet,
  figma: SiFigma,
  flutter: SiFlutter,
  git: SiGit,
  github: SiGithub,
  gitlab: SiGitlab,
  go: SiGo,
  html: SiHtml5,
  java: SiOpenjdk,
  js: SiJavascript,
  linux: SiLinux,
  mikrotik: SiMikrotik,
  mysql: SiMysql,
  nest: SiNestjs,
  next: SiNextdotjs,
  php: SiPhp,
  postgres: SiPostgresql,
  postman: SiPostman,
  python: SiPython,
  react: SiReact,
  ts: SiTypescript,
  vite: SiVite,
  vue: SiVuedotjs,
};

export default function Skills() {
  return (
    <section className="wrap reveal">
      <h2>Skills</h2>
      <div className="skill-sets">
        {skills.map((group) => (
          <div key={group.label} className="skill-set">
            <h3>{group.label}</h3>
            <ul className="skills">
              {group.items.map(({ label, icon }) => {
                const Svg = icons[icon];
                return (
                  <li key={label}>
                    {Svg ? <Svg aria-hidden="true" /> : null}
                    {label}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
      <dl className="skill-groups">
        {skillGroups.map((g) => (
          <div key={g.label}>
            <dt>{g.label}</dt>
            <dd>
              <ul className="chips">
                {g.items.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
