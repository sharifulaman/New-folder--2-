import Page from "../components/layout/Page";
import PageHeader from "../components/layout/PageHeader";
import { Link } from "../router";
import useDocumentTitle from "../useDocumentTitle";

export default function NotFound() {
  useDocumentTitle("Page not found");
  return (
    <>
      <PageHeader title="Page not found" intro="That link doesn’t go anywhere any more." crumbs={[{ label: "Home", href: "/" }, { label: "404" }]} />
      <Page compact>
        <section className="wrap notfound">
          <p className="big404">404</p>
          <div className="case-links">
            <Link className="btn" href="/">
              Back home
            </Link>
            <Link className="btn btn-ghost" href="/projects">
              See projects
            </Link>
          </div>
        </section>
      </Page>
    </>
  );
}
