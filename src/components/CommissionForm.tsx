import { useState } from 'react';
import './CommissionForm.css';

interface CommissionFormProps {
  creatorName?: string;
  onSubmit?: (data: CommissionData) => void;
}

export interface CommissionData {
  title: string;
  description: string;
  category: string;
  budget: string;
  deadline: string;
  references: string;
}

const categories = ['3D Character', '3D Environment', '3D Prop', 'Illustration', 'Concept Art', 'Animation'];

export default function CommissionForm({ creatorName, onSubmit }: CommissionFormProps) {
  const [formData, setFormData] = useState<CommissionData>({
    title: '',
    description: '',
    category: '',
    budget: '',
    deadline: '',
    references: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit?.(formData);
  };

  return (
    <form className="commission-form" onSubmit={handleSubmit} id="commission-form">
      {creatorName && (
        <p className="commission-form-to">
          Commissioning <strong>{creatorName}</strong>
        </p>
      )}

      <div className="input-group">
        <label htmlFor="commission-title">Project Title</label>
        <input
          type="text"
          id="commission-title"
          name="title"
          className="input"
          value={formData.title}
          onChange={handleChange}
          placeholder="e.g. Fantasy Warrior Character Design"
          required
        />
      </div>

      <div className="input-group">
        <label htmlFor="commission-category">Category</label>
        <select
          id="commission-category"
          name="category"
          className="select"
          value={formData.category}
          onChange={handleChange}
          required
        >
          <option value="">Select a category</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      <div className="input-group">
        <label htmlFor="commission-description">Description</label>
        <textarea
          id="commission-description"
          name="description"
          className="textarea"
          value={formData.description}
          onChange={handleChange}
          placeholder="Describe your vision in detail — style preferences, colors, mood, specific elements..."
          required
        />
      </div>

      <div className="commission-form-row">
        <div className="input-group">
          <label htmlFor="commission-budget">Budget (XLM)</label>
          <input
            type="number"
            id="commission-budget"
            name="budget"
            className="input"
            value={formData.budget}
            onChange={handleChange}
            placeholder="500"
            min="0"
            required
          />
        </div>

        <div className="input-group">
          <label htmlFor="commission-deadline">Deadline</label>
          <input
            type="date"
            id="commission-deadline"
            name="deadline"
            className="input"
            value={formData.deadline}
            onChange={handleChange}
            required
          />
        </div>
      </div>

      <div className="input-group">
        <label htmlFor="commission-references">Reference Links</label>
        <input
          type="text"
          id="commission-references"
          name="references"
          className="input"
          value={formData.references}
          onChange={handleChange}
          placeholder="Links to reference images or mood boards (optional)"
        />
      </div>

      <button type="submit" className="btn btn-primary btn-lg commission-submit" id="commission-submit-btn">
        Submit Commission Request
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
        </svg>
      </button>
    </form>
  );
}
