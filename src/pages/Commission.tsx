import CommissionForm from '../components/CommissionForm';
import type { CommissionData } from '../components/CommissionForm';
import './Commission.css';

export default function Commission() {
  const handleSubmit = (data: CommissionData) => {
    // Placeholder: In production, this would invoke the commission smart contract
    // The escrow contract would hold the funds until milestones are met
    console.log('Commission submitted:', data);
    alert('Commission request submitted! (Smart contract integration pending)');
  };

  return (
    <div className="page-content commission-page" id="commission-page">
      <div className="container">
        <div className="commission-layout">
          <div className="commission-main">
            <div className="section-header">
              <h1>New <span className="gradient-text">Commission</span></h1>
              <p>Describe your dream artwork and let our creators bring it to life</p>
            </div>
            <CommissionForm onSubmit={handleSubmit} />
          </div>

          <aside className="commission-sidebar">
            <div className="card commission-info-card">
              <h3>How Commissions Work</h3>
              <ol className="commission-steps">
                <li>
                  <span className="commission-step-num">1</span>
                  <div>
                    <strong>Submit Request</strong>
                    <p>Describe your vision and set your budget</p>
                  </div>
                </li>
                <li>
                  <span className="commission-step-num">2</span>
                  <div>
                    <strong>Creator Accepts</strong>
                    <p>Your chosen creator reviews and accepts the commission</p>
                  </div>
                </li>
                <li>
                  <span className="commission-step-num">3</span>
                  <div>
                    <strong>Escrow Holds Funds</strong>
                    <p>Your XLM is securely held in a Stellar smart contract</p>
                  </div>
                </li>
                <li>
                  <span className="commission-step-num">4</span>
                  <div>
                    <strong>Work & Approve</strong>
                    <p>Review milestones, request revisions, and approve the final piece</p>
                  </div>
                </li>
                <li>
                  <span className="commission-step-num">5</span>
                  <div>
                    <strong>Release Payment</strong>
                    <p>Funds are released to the creator upon your approval</p>
                  </div>
                </li>
              </ol>
            </div>

            <div className="card commission-info-card">
              <h3>🔒 Escrow Protection</h3>
              <p className="commission-info-text">
                All commissions are protected by Stellar smart contracts. Your funds
                are held in escrow until you approve the final artwork. Both parties
                are protected throughout the process.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
