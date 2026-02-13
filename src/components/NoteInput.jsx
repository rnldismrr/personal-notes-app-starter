import React from 'react';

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
    this.setState(() => {
      return {
        title: event.target.value,
      };
    });
  }

  onBodyInputHandler(event) {
    this.setState(() => {
      return {
        body: event.target.innerHTML,
      };
    });
  }

  onSubmitHandler() {
    this.props.addNote(this.state);
  }

  render() {
    return (
      <div className="add-new-page__input">
        <input
          className="add-new-page__input__title"
          placeholder="Judul catatan..."
          value={this.state.title}
          onChange={this.onTitleChangeHandler}
        />
        <div
          className="add-new-page__input__body"
          data-placeholder="Tulis isi catatanmu di sini..."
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

export default NoteInput;