import { Link } from 'react-router-dom'
export function NotFoundPage() { return <div className="grid min-h-[60vh] place-items-center text-center"><div><p className="text-7xl font-bold text-accent">404</p><h1 className="mt-3 text-2xl font-bold text-ink">Page not found</h1><Link className="mt-6 inline-block text-sm font-semibold text-accent" to="/">Back to dashboard</Link></div></div> }
