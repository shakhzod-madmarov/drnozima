import {
  DentalToothMolar,
  DentalVeneerCrown,
  DentalImplantFixture,
  DentalWhiteningZoom,
  DentalSurgeryExtraction,
  IconSparkleStar,
  IconDigitalXray,
} from "./MedicalIcons";

/**
 * Shared Required (*) indicator so every required field across booking forms
 * renders with identical color, size, weight, and spacing.
 */
export const RequiredMark = () => (
  <span className="text-rose-500 font-bold ml-0.5 select-none" aria-hidden="true">
    *
  </span>
);

/** Render the matching clinical dental icon for a booking service ID. */
export const BookingServiceIcon = ({ serviceId, className = "w-4 h-4" }) => {
  switch (serviceId) {
    case "tish-davolash":
      return <DentalToothMolar className={className} />;
    case "implantatsiya":
      return <DentalImplantFixture className={className} />;
    case "ortopediya":
      return <DentalVeneerCrown className={className} />;
    case "estetik-stomatologiya":
      return <IconSparkleStar className={className} />;
    case "tish-oqartirish":
      return <DentalWhiteningZoom className={className} />;
    case "xirurgiya":
      return <DentalSurgeryExtraction className={className} />;
    case "rentgen-diagnostika":
      return <IconDigitalXray className={className} />;
    default:
      return <DentalToothMolar className={className} />;
  }
};
