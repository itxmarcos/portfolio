import { Link } from 'react-router-dom'
import { profile } from '../data/profile'
import { usePageTitle } from '../hooks/usePageTitle'

export default function NotFound() {
  usePageTitle(`Page not found | ${profile.name}`)

  return (
    <div className="not-found">
      <p className="eyebrow">404</p>
      <h1 className="detail__title">This page does not exist.</h1>
      <Link className="btn btn--primary" to="/">
        Back to the home page
      </Link>
    </div>
  )
}
