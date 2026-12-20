import { Link, NavLink } from "react-router-dom";
import "./Header.css";

interface LinkType {
    to: string;
    label: string;
}

interface HeaderProps {
    links: LinkType[];
}

const Header = (props: HeaderProps) => {
    return (
        <header role="banner">
            <div className="header-content">
                <Link to="/" className="left" aria-label="Serre Lab home, Brown University">
                    <img src="/brown-logo-small.webp" alt="Brown University crest" className="brown-logo" width={40} height={46} />
                    <span className="brand-divider" aria-hidden="true" />
                    <span className="lab-logo">
                        <img src="/brand/serre-lab-mark-transparent-for-light-bg.svg" alt="" aria-hidden="true" width={64} height={64} />
                        <span className="lab-wordmark">
                            <span className="lab-name">Serre Lab</span>
                            <span className="lab-tagline">Vision · Neuroscience · AI</span>
                        </span>
                    </span>
                </Link>

                <nav className="links" aria-label="Primary navigation">
                    {props.links.map((link, index) => (
                        <NavLink end key={index} to={link.to} className={link.to === "/lab-links" ? "internal-nav-link" : undefined}>
                            {link.label}
                        </NavLink>
                    ))}
                </nav>
            </div>
        </header>
    );
};

export default Header;
