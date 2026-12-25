import {useState} from 'react';
import {ArrowRight} from 'lucide-react';
import {Dictation} from '../components/voice-capture';

export type Lesson = {
  before: number[];
  incoming: number;
  after: number[];
  standard: boolean;
  next: () => void;
  reset: () => void;
};

export function Practice({before, incoming, after, standard, next, reset}: Lesson) {
  const [answer, setAnswer] = useState('');
  const [listening, setListening] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const numberWords = ['zero','one','two','three','four','five','six','seven','eight','nine'];
  const prediction = answer.toLowerCase().trim().replace(/[.!?]+$/, '').replace(/^page\s+/, '');
  const correct = prediction === String(after[0]) || prediction === numberWords[after[0]];
  return <>
    <div className="pd-page-label">PIP / GUIDED PRACTICE</div>
    {!standard ? <>
      <h2>Check the output.</h2>
      <p>You changed the program. Compare its output with the original rule: remove the first page and append the incoming one.</p>
      <p>With the original rule, [{before.join(', ')}] becomes [{[...before.slice(1),incoming].join(', ')}].</p>
      <button className="pd-button" onClick={reset}>Restore example</button>
    </> : <>
      <h2>Why did page {before[0]} leave?</h2>
      <p>Page {before[0]} arrived first. The code removes it with <code>shift()</code> and adds page {incoming} at the back with <code>push()</code>.</p>
      <div className="pd-response" aria-live="polite">
        <h3>Predict the next step</h3>
        <p>The queue now holds {after.join(', ')}. Which page will leave next?</p>
        {submitted && <p role="status">{correct ? 'Correct. Page '+after[0]+' has waited the longest.' : 'Try again. Look at the first slot in the queue, regardless of the page number.'}</p>}
      </div>
      <form onSubmit={e=>{e.preventDefault();if(answer.trim()&&!listening)setSubmitted(true);}}>
        <label htmlFor="prediction">Say or type a page number</label>
        <input id="prediction" value={answer} onChange={e=>{setAnswer(e.target.value);setSubmitted(false);}} maxLength={60} placeholder="Page …" />
        <div className="practice-actions">
          <button type="submit" className="pd-button" disabled={listening||!answer.trim()}>Check answer</button>
          <button type="button" className="pd-text-button" onClick={next}>Next page <ArrowRight size={14}/></button>
        </div>
      </form>
      <p className="mic-note">Optional dictation uses your browser’s speech service, which may receive your audio.</p>
      <Dictation compact showPrivacy={false} onListening={setListening} onText={text=>{setAnswer(text.trim());setSubmitted(false);}}/>
    </>}
  </>;
}
