/**
 * Modal showing a single service provider row (mapped via useUserDetails + mapServiceProviderToDetails).
 */
import { memo } from "react";
import Modal from "../molecules/Modal";
import IconText from "../molecules/IconText";
import Badge from "../atoms/Badge";
import Button from "../atoms/Button";
import Icon from "../atoms/Icon";
import Textarea from "../atoms/Textarea";
import useUserDetails from "../../hooks/useUserDetails";

const UserDetailsModal = memo(function UserDetailsModal({ open, user, onClose }) {
  const {
    details,
    notes,
    handleNotesChange,
    handleOnboard,
    handleReject,
  } = useUserDetails({ onClose, user });

  return (
    <Modal open={open} onClose={onClose} title="User Details" icon="user">
      {details ? (
      <div className="space-y-5">
        <div>
          <div className="flex items-center gap-3 mb-2 flex-wrap">
            <h3 className="text-base font-bold text-gray-900">{details.companyName}</h3>
            <Badge variant="neutral">{details.type}</Badge>
            <Badge variant={details.statusBadgeVariant}>{details.badge}</Badge>
          </div>
          <IconText icon="email">{details.contactEmail}</IconText>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-gray-900 mb-2">Contact Information</h4>
          <div className="space-y-2">
            <div className="flex items-center gap-4 flex-wrap">
              <IconText icon="email">{details.email}</IconText>
              <IconText icon="phone">{details.phone}</IconText>
            </div>
            <div className="flex items-center gap-4 flex-wrap">
              <IconText icon="location">
                {details.country}
                {details.postcode ? ` · ${details.postcode}` : ""}
              </IconText>
              <IconText icon="calendar">Signed up {details.signedUp}</IconText>
            </div>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-gray-900 mb-2">Vendor Details</h4>
          <IconText icon="user">{details.customerType}</IconText>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-gray-900 mb-2">Services</h4>
          <div className="flex flex-wrap gap-2">
            {details.services.map((service) => (
              <span key={service} className="px-3 py-1 bg-gray-100 text-gray-600 text-sm rounded-lg">
                {service}
              </span>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Icon name="note" className="w-4 h-4 text-gray-400" />
              <h4 className="text-sm font-semibold text-gray-900">Internal Notes</h4>
            </div>
            <button type="button" className="flex items-center gap-1 text-sm text-gray-500 hover:text-blue-600 transition-colors">
              <Icon name="edit" className="w-3.5 h-3.5" />
              Edit
            </button>
          </div>
          <Textarea
            value={notes}
            onChange={handleNotesChange}
            placeholder="No Note Added yet"
            rows={3}
          />
        </div>

        <div className="flex gap-3 pt-2">
          <Button onClick={handleOnboard} shape="pill" className="flex-1 py-2.5">
            Onboard
          </Button>
          <Button variant="danger" onClick={handleReject} shape="pill" className="flex-1 py-2.5">
            Reject
          </Button>
        </div>
      </div>
      ) : null}
    </Modal>
  );
});

export default UserDetailsModal;
