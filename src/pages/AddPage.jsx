import React from 'react';
import { useNavigate } from 'react-router-dom';
import { addNote } from '../utils/network-data';
import { LanguageContext } from '../context/LanguageContext';

class NoteInput extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      title: '',
      body: '',
    };
    this.onTitleChangeHandler = this.onTitleChangeHandler.bind(this);
    this.onBodyInputHandler = this.onBodyInputHandler.bind(this);
    this.onSubmitHandler = this.onSubmitHandler.bind(this);
  }

  onTitleChangeHandler(event) {
    this.setState({ title: event.target.value });
  }

  onBodyInputHandler(event) {
    this.setState({ body: event.target.innerHTML });
  }

  onSubmitHandler() {
    this.props.addNote(this.state);
  }

  render() {
    const { t } = this.props;
    return (
      <div className="add-new-page__input">
        <input
          className="add-new-page__input__title"
          placeholder={t.titlePlaceholder}
          value={this.state.title}
          onChange={this.onTitleChangeHandler}
        />
        <div
          className="add-new-page__input__body"
          data-placeholder={t.bodyPlaceholder}
          contentEditable
          onInput={this.onBodyInputHandler}
        />
        <div className="add-new-page__action">
          <button
            className="action"
            type="button"
            title="Simpan"
            onClick={this.onSubmitHandler}
          >
            ✓
          </button>
        </div>
      </div>
    );
  }
}

function AddPage() {
  const navigate = useNavigate();

  async function onAddNoteHandler({ title, body }) {
    const { error } = await addNote({ title, body });
    if (!error) {
      navigate('/');
    }
  }

  return (
    <LanguageContext.Consumer>
      {({ t }) => (
        <>
          <h2>{t.addNote}</h2>
          <NoteInput addNote={onAddNoteHandler} t={t} />
        </>
      )}
    </LanguageContext.Consumer>
  );
}

export default AddPage;