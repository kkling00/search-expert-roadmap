import Link from "next/link";
export default function NotFound() {
  return <><h1 className="title">This page doesn&apos;t exist</h1><p className="lead mb-6 mt-3">The course has 30 days, and the map lists all of them.</p><Link className="btn" href="/">Open the map</Link></>;
}
