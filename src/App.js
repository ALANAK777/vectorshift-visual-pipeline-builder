import { PipelineToolbar } from './toolbar';
import { PipelineUI } from './ui';
import { SubmitButton } from './submit';

function App() {
  return (
    <div className="vs-app">
      <header className="vs-topbar">
        <div className="vs-breadcrumb">Projects / <b>Pipeline Builder</b></div>
        <div className="vs-topbar__title">VectorShift Pipeline</div>
        <SubmitButton />
      </header>
      <PipelineToolbar />
      <PipelineUI />
    </div>
  );
}

export default App;
