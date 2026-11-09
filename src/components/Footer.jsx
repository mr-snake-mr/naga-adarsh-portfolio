import { Github, Linkedin, Mail } from 'lucide-react';
import { IconLink } from './ui';

export default function Footer() {
  return (
    <footer className="foot" data-component="site-footer">
      <div className="wrap">
        <div className="foot-row">
          <div className="foot-brand">
            <p className="foot-stamp" aria-hidden="true">nag</p>
            <p className="foot-line">
              designed and built by naga adarsh. handwritten react, no template.
            </p>
          </div>

          <ul className="foot-social" aria-label="Profiles">
            <li>
              <IconLink href="https://github.com/mr-snake-mr" label="GitHub profile (opens in new tab)">
                <Github size={18} strokeWidth={2} />
              </IconLink>
            </li>
            <li>
              <IconLink href="https://linkedin.com/in/naga-adarsh" label="LinkedIn profile (opens in new tab)">
                <Linkedin size={18} strokeWidth={2} />
              </IconLink>
            </li>
            <li>
              <IconLink href="mailto:nagaadarsh354@gmail.com" label="Email nagaadarsh354@gmail.com">
                <Mail size={18} strokeWidth={2} />
              </IconLink>
            </li>
            <li>
              <IconLink text href="https://www.codechef.com/users/mr_snake_mr" label="CodeChef profile (opens in new tab)">
                cc
              </IconLink>
            </li>
            <li>
              <IconLink text href="https://leetcode.com/naga_adarsh_s" label="LeetCode profile (opens in new tab)">
                lc
              </IconLink>
            </li>
            <li>
              <IconLink text href="https://codolio.com/profile/fOaTXef" label="Codolio profile (opens in new tab)">
                cd
              </IconLink>
            </li>
          </ul>
        </div>

        <div className="foot-bottom">
          <span className="barcode barcode--wide" aria-hidden="true" />
          <p className="foot-meta">chennai, india · graduating 2027 · nag.is-a.dev</p>
          <a className="foot-top" href="#top">back to top <span aria-hidden="true">↑</span></a>
        </div>
      </div>
    </footer>
  );
}

