import { COUNTRIES, DATA_CHECKED, formatMoney, type University } from '../data';
import { FX_DEFAULT } from '../data/costs';
import { SCHOLARSHIPS } from '../data/scholarships';
import { departmentName } from '../lib/courses';
import { specsOf } from '../lib/specs';
import { CURRENCY_OF, estimateCost, formatInr, FX_INPUTS, type CostSettings } from '../lib/cost';
import { bandOf, matchUniversity, TAG_LABEL } from '../lib/match';
import { AUTHOR, COPYRIGHT_YEAR } from '../lib/brand';

interface Props {
  unis: University[];
  tenPoint: number | null;
  cost: CostSettings;
  name: string;
  /** Show it on screen as a sheet of paper (used to check the layout); otherwise only when printing. */
  preview?: boolean;
}

const SITE = 'https://algowanderer.github.io/uni-picker/';
const today = () => new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

/**
 * A clean A4 report of the shortlist: summary table, estimated costs, one block per university and
 * the sources. Styled in src/index.css (.report) so it prints the same on every browser.
 */
export default function PrintReport({ unis, tenPoint, cost, name, preview = false }: Props) {
  const costs = unis.map((u) => estimateCost(u, cost));
  const countries = [...new Set(unis.map((u) => u.country))];
  const ids = new Set(unis.map((u) => u.id));
  const scholarships = SCHOLARSHIPS.filter((s) => countries.includes(s.country) && (s.appliesTo === 'all' || s.appliesTo.some((id) => ids.has(id))));
  const hasMissingFee = costs.some((c) => c?.missingOneTimeFee);

  return (
    <div className={preview ? 'report report-preview' : 'report report-print'}>
      <header className="report-head">
        <div>
          <p className="report-brand">Uni Picker</p>
          <h1 className="report-title">Shortlist report</h1>
          <p className="report-sub">Engineering master&apos;s abroad</p>
        </div>
        <div className="report-meta">
          <p>{today()}</p>
          {name.trim() && (
            <p>
              Prepared for <strong>{name.trim()}</strong>
            </p>
          )}
          {tenPoint !== null && <p>Grades entered: {tenPoint.toFixed(2).replace(/\.?0+$/, '')} / 10</p>}
        </div>
      </header>

      <h2>At a glance</h2>
      <table>
        <thead>
          <tr>
            <th>University</th>
            <th>QS 2027</th>
            <th className="num">Tuition a year</th>
            <th className="num">Estimated total</th>
            {tenPoint !== null && <th>Fit</th>}
          </tr>
        </thead>
        <tbody>
          {unis.map((u, i) => {
            const c = costs[i];
            return (
              <tr key={u.id}>
                <td>
                  <strong>{u.name}</strong>
                  <br />
                  <span className="muted">
                    {u.city}, {COUNTRIES[u.country].name}
                  </span>
                </td>
                <td>{u.qs ? `#${u.qs.rank.replace('=', '')}` : 'No rank'}</td>
                <td className="num">{formatMoney(u.fees.firstYear, u.country)}</td>
                <td className="num">
                  {c ? (
                    <>
                      <strong>{formatInr(c.totalInr)}</strong>
                      <br />
                      <span className="muted">
                        {c.years} {c.years === 1 ? 'year' : 'years'}
                      </span>
                    </>
                  ) : (
                    'Not found'
                  )}
                </td>
                {tenPoint !== null && (
                  <td>
                    <span className={`tag tag-${matchUniversity(u, tenPoint).tag.toLowerCase()}`}>{TAG_LABEL[matchUniversity(u, tenPoint).tag]}</span>
                  </td>
                )}
              </tr>
            );
          })}
        </tbody>
      </table>
      <p className="note">
        Estimated total = tuition for every year + one-time fee + living costs + a one-off allowance for flights, visa and setup, converted to rupees at{' '}
        {FX_INPUTS.filter((f) => countries.some((c) => CURRENCY_OF[c] === f.code))
          .map((f) => `₹${cost.fx[f.code]} per ${f.unit}`)
          .join(' and ')}{' '}
        (default rates from {FX_DEFAULT.asOf}).
        {hasMissingFee && ' Where a one-time fee was not found it is left out.'}
      </p>

      <h2>Universities</h2>
      {unis.map((u, i) => {
        const c = costs[i];
        const programmes = (u.departments?.schools ?? []).flatMap((s) => s.departments.map(departmentName));
        return (
          <section key={u.id} className="uni">
            <div className="uni-head">
              <div>
                <h3>{u.name}</h3>
                <p className="muted">
                  {u.city} · {COUNTRIES[u.country].name} · {COUNTRIES[u.country].types.find((t) => t.id === u.type)?.label}
                </p>
              </div>
              {tenPoint !== null && <span className={`tag tag-${matchUniversity(u, tenPoint).tag.toLowerCase()}`}>{TAG_LABEL[matchUniversity(u, tenPoint).tag]}</span>}
            </div>
            <p className="blurb">{u.knownFor}</p>
            <dl className="kv">
              <dt>Fees</dt>
              <dd>
                <strong>{formatMoney(u.fees.firstYear, u.country)}</strong> first year ·{' '}
                {u.fees.admission === null ? `${COUNTRIES[u.country].oneTimeFeeLabel.toLowerCase()} not found` : `${COUNTRIES[u.country].oneTimeFeeLabel.toLowerCase()} ${formatMoney(u.fees.admission, u.country)}`}.
                <span className="muted"> {u.fees.basis}.</span>
                {u.fees.note && <span className="muted"> {u.fees.note}</span>}
              </dd>
              {c && (
                <>
                  <dt>Estimated cost</dt>
                  <dd>
                    <strong>{formatInr(c.totalInr)}</strong> over {c.years} {c.years === 1 ? 'year' : 'years'}
                    <span className="muted">
                      {' '}
                      (tuition {formatMoney(c.tuition, u.country)}, living {formatMoney(Math.round(c.living), u.country)} at {formatMoney(Math.round(c.livingPerMonth), u.country)} a month, one-off {formatMoney(c.oneOff, u.country)})
                    </span>
                  </dd>
                </>
              )}
              <dt>Ranking</dt>
              <dd>
                {u.qs ? `#${u.qs.rank.replace('=', '')} in the world (${u.qs.edition})` : 'No verified QS 2027 rank'} · selectivity (our estimate): {bandOf(u).label}
              </dd>
              {u.entryRequirement && (
                <>
                  <dt>Entry</dt>
                  <dd>{u.entryRequirement.text}</dd>
                </>
              )}
              <dt>Courses</dt>
              <dd>
                {u.courses.join(' · ')}
                {u.coursesApproximate && <span className="muted"> (approximate)</span>}
              </dd>
              {specsOf(u).length > 0 && (
                <>
                  <dt>CS specializations</dt>
                  <dd>
                    {specsOf(u).join(' · ')}
                    {u.specializations?.coverage === 'partial' && <span className="muted"> (partial)</span>}
                  </dd>
                </>
              )}
              {programmes.length > 0 && (
                <>
                  <dt>{COUNTRIES[u.country].departmentsLabel}</dt>
                  <dd>
                    {programmes.slice(0, 8).join(' · ')}
                    {programmes.length > 8 && <span className="muted"> and {programmes.length - 8} more</span>}
                  </dd>
                </>
              )}
              <dt>Sources</dt>
              <dd className="links">
                <span>Website: {u.website}</span>
                <span>
                  Fees: {u.fees.source.url} <em>(checked {u.fees.source.checked})</em>
                </span>
                {u.qs && (
                  <span>
                    QS: {u.qs.source.url} <em>(checked {u.qs.source.checked})</em>
                  </span>
                )}
              </dd>
            </dl>
          </section>
        );
      })}

      {scholarships.length > 0 && (
        <>
          <h2>Scholarships that may apply</h2>
          <ul className="sch">
            {scholarships.map((s) => (
              <li key={s.id}>
                <strong>{s.name}</strong>. {s.amount}. <span className="muted">{s.window}</span>
              </li>
            ))}
          </ul>
        </>
      )}

      <h2>Please note</h2>
      <ul className="sch">
        <li>The fit level (strong fit, good fit, borderline or reach) compares your grades with our own rough range for each university&apos;s selectivity. It is an estimate, not a prediction of admission.</li>
        <li>Fees, rankings and requirements change every year. Data was last checked in {DATA_CHECKED}. Confirm every figure with the university before you plan your budget.</li>
        <li>Costs are estimates built from published fees plus rough living-cost assumptions. They are not quotes.</li>
      </ul>

      <footer className="report-footer">
        <span>© {COPYRIGHT_YEAR} {AUTHOR}. All rights reserved.</span>
        <span>Uni Picker · {SITE}</span>
      </footer>
    </div>
  );
}
