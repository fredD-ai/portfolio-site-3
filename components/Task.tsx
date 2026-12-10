import React, { useState } from 'react';
import { site, task } from '../data/site';

type State = 'idle' | 'sending' | 'sent' | 'mailto' | 'error';

// "Give me one task": the morning form. Posts to site.formEndpoint when set, otherwise opens a
// prefilled email so nothing is lost while the endpoint is still a placeholder.
const Task: React.FC = () => {
  const [state, setState] = useState<State>('idle');
  const [name, setName] = useState('');

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const n = String(data.get('name') || '');
    const email = String(data.get('email') || '');
    const text = String(data.get('task') || '');
    setName(n);
    if (!site.formEndpoint) {
      const body = `Hi Fred,\n\nOne task that keeps coming back:\n${text}\n\n${n}\n${email}`;
      location.href = `mailto:${site.email}?subject=${encodeURIComponent('One task for Fred')}&body=${encodeURIComponent(body)}`;
      setState('mailto');
      return;
    }
    setState('sending');
    try {
      const r = await fetch(site.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ name: n, email, task: text }) });
      setState(r.ok ? 'sent' : 'error');
    } catch {
      setState('error');
    }
  };

  const done = state === 'sent' || state === 'mailto';

  return (
    <section className="task" id="task" data-hour="33" aria-labelledby="task-h">
      <div className="task__inner">
        <p className="task__stamp" data-split="chars">{task.stamp}</p>
        <h2 id="task-h" className="task__h" data-split="lines">{task.heading}</h2>
        <p className="task__sub" data-reveal="fade">{task.sub}</p>

        {done ? (
          <div className="task__thanks" role="status">
            <p className="task__thanks-h">{task.thanksTitle(name)}</p>
            <p>{state === 'sent' ? task.thanksText : task.mailtoText}</p>
          </div>
        ) : (
          <form className="task__form" onSubmit={submit} data-reveal="fade" data-delay="0.1">
            <div className="field">
              <label htmlFor="t-name">{task.name}</label>
              <input id="t-name" name="name" type="text" autoComplete="name" required />
            </div>
            <div className="field">
              <label htmlFor="t-email">{task.email}</label>
              <input id="t-email" name="email" type="email" autoComplete="email" required />
            </div>
            <div className="field field--wide">
              <label htmlFor="t-task">{task.text}</label>
              <textarea id="t-task" name="task" rows={3} required placeholder={task.textHint}></textarea>
            </div>
            <div className="task__actions">
              <button type="submit" className="btn btn--lamp btn--big" data-fill disabled={state === 'sending'}>
                <span className="btn__fill" aria-hidden="true"></span>
                {state === 'sending' ? task.sending : task.submit}
              </button>
              <span className="task__or">{task.or} <a className="link" href={site.booking} target="_blank" rel="noopener noreferrer">{task.call}</a></span>
            </div>
            {state === 'error' && (
              <p className="task__error" role="alert">{task.error} <a className="link" href={`mailto:${site.email}`}>{site.email}</a></p>
            )}
          </form>
        )}
      </div>
    </section>
  );
};

export default Task;
