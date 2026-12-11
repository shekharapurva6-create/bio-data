import React from 'react';
import { BIODATA } from '../data/biodata';
import { FloralCornerOrnament } from './Ornaments';

interface BiodataPdfTemplateProps {
  croppedPhotoSrc: string;
  isContactVisible: boolean;
}

export const BiodataPdfTemplate = React.forwardRef<
  HTMLDivElement,
  BiodataPdfTemplateProps
>(({ croppedPhotoSrc, isContactVisible }, ref) => {
  return (
    <div
      aria-hidden="true"
      className="fixed left-[-9999px] top-0 z-[-1] pointer-events-none no-print"
    >
      <div
        ref={ref}
        style={{
          width: '794px',
          minHeight: '1123px',
          backgroundColor: '#FFF8E9',
          color: '#3D161B',
          fontFamily: "'Inter', sans-serif",
          padding: '26px',
          boxSizing: 'border-box',
          position: 'relative',
        }}
      >
        {/* Outer Ornamental Frame */}
        <div
          style={{
            border: '1.5px solid #D4AF37',
            borderRadius: '16px',
            padding: '22px 26px',
            minHeight: '1071px',
            backgroundColor: '#FFF8E9',
            position: 'relative',
            boxSizing: 'border-box',
          }}
        >
          {/* Inner thin border */}
          <div
            style={{
              position: 'absolute',
              inset: '7px',
              border: '0.75px solid rgba(212, 175, 55, 0.45)',
              borderRadius: '12px',
              pointerEvents: 'none',
            }}
          />

          <FloralCornerOrnament
            position="top-left"
            className="absolute top-2.5 left-2.5 w-11 h-11"
          />
          <FloralCornerOrnament
            position="top-right"
            className="absolute top-2.5 right-2.5 w-11 h-11"
          />
          <FloralCornerOrnament
            position="bottom-left"
            className="absolute bottom-2.5 left-2.5 w-11 h-11"
          />
          <FloralCornerOrnament
            position="bottom-right"
            className="absolute bottom-2.5 right-2.5 w-11 h-11"
          />

          {/* Top Header Banner */}
          <div style={{ textAlign: 'center', marginBottom: '16px', paddingTop: '4px' }}>
            <p
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: '12px',
                fontWeight: 700,
                letterSpacing: '0.32em',
                color: '#851525',
                margin: 0,
              }}
            >
              MATRIMONIAL BIODATA
            </p>
            <div
              style={{
                width: '120px',
                height: '1px',
                backgroundColor: '#D4AF37',
                margin: '7px auto 0',
              }}
            />
          </div>

          {/* Hero Two-Column Summary */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '24px',
              backgroundColor: '#F3E8D2',
              border: '1px solid rgba(212, 175, 55, 0.65)',
              borderRadius: '14px',
              padding: '16px 20px',
              marginBottom: '18px',
            }}
          >
            {/* Portrait */}
            <div
              style={{
                width: '152px',
                height: '190px',
                flexShrink: 0,
                borderRadius: '14px',
                border: '1.5px solid #D4AF37',
                backgroundColor: '#FFF8E9',
                padding: '5px',
                boxSizing: 'border-box',
              }}
            >
              <img
                src={croppedPhotoSrc}
                alt={BIODATA.hero.photoAlt}
                style={{
                  width: '100%',
                  height: '100%',
                  borderRadius: '10px',
                  display: 'block',
                }}
              />
            </div>

            {/* Name & Bio Header */}
            <div style={{ flex: 1 }}>
              <p
                style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontSize: '11px',
                  fontWeight: 700,
                  letterSpacing: '0.26em',
                  color: '#851525',
                  margin: '0 0 4px 0',
                }}
              >
                {BIODATA.hero.eyebrow}
              </p>
              <h1
                style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  fontSize: '27px',
                  fontWeight: 700,
                  color: '#68101C',
                  margin: '0 0 4px 0',
                  lineHeight: 1.15,
                }}
              >
                {BIODATA.hero.name}
              </h1>
              <p
                style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontSize: '16px',
                  fontStyle: 'italic',
                  fontWeight: 600,
                  color: '#851525',
                  margin: '0 0 10px 0',
                }}
              >
                {BIODATA.hero.subtitle}
              </p>
              <div
                style={{
                  width: '72px',
                  height: '1.5px',
                  backgroundColor: '#D4AF37',
                  marginBottom: '9px',
                }}
              />
              <p
                style={{
                  fontSize: '12px',
                  lineHeight: 1.5,
                  color: '#5C3439',
                  margin: 0,
                }}
              >
                {BIODATA.hero.description}
              </p>
            </div>
          </div>

          {/* Personal Details Section */}
          <div style={{ marginBottom: '16px' }}>
            <h2
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontSize: '16px',
                fontWeight: 700,
                color: '#68101C',
                borderBottom: '1px solid #D4AF37',
                paddingBottom: '4px',
                margin: '0 0 10px 0',
              }}
            >
              Personal Details
            </h2>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '6px 18px',
              }}
            >
              {BIODATA.personalDetails.map((item) => (
                <div
                  key={item.label}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'baseline',
                    borderBottom: '0.75px solid rgba(212, 175, 55, 0.35)',
                    padding: '4px 2px',
                    fontSize: '11.5px',
                  }}
                >
                  <span
                    style={{
                      fontFamily: "'Cormorant Garamond', Georgia, serif",
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      letterSpacing: '0.08em',
                      color: '#851525',
                    }}
                  >
                    {item.label}
                  </span>
                  <span style={{ fontWeight: 500, color: '#3D161B' }}>
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Educational Qualifications */}
          <div style={{ marginBottom: '16px' }}>
            <h2
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontSize: '16px',
                fontWeight: 700,
                color: '#68101C',
                borderBottom: '1px solid #D4AF37',
                paddingBottom: '4px',
                margin: '0 0 8px 0',
              }}
            >
              Educational Qualifications
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
              {BIODATA.education.map((edu) => (
                <div
                  key={edu.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    fontSize: '11.5px',
                    color: '#3D161B',
                    padding: '2px 0',
                  }}
                >
                  <span
                    style={{
                      width: '6px',
                      height: '6px',
                      borderRadius: '999px',
                      backgroundColor: '#851525',
                      border: '1px solid #D4AF37',
                      flexShrink: 0,
                    }}
                  />
                  <span>{edu.fullText}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Family Background */}
          <div style={{ marginBottom: '16px' }}>
            <h2
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontSize: '16px',
                fontWeight: 700,
                color: '#68101C',
                borderBottom: '1px solid #D4AF37',
                paddingBottom: '4px',
                margin: '0 0 8px 0',
              }}
            >
              Family Background
            </h2>
            <table
              style={{
                width: '100%',
                borderCollapse: 'collapse',
                fontSize: '11px',
                border: '1px solid rgba(212, 175, 55, 0.5)',
              }}
            >
              <thead>
                <tr style={{ backgroundColor: '#851525', color: '#FFF8E9' }}>
                  <th
                    style={{
                      textAlign: 'left',
                      padding: '6px 10px',
                      fontFamily: "'Cormorant Garamond', Georgia, serif",
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      width: '24%',
                    }}
                  >
                    Relation
                  </th>
                  <th
                    style={{
                      textAlign: 'left',
                      padding: '6px 10px',
                      fontFamily: "'Cormorant Garamond', Georgia, serif",
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      width: '32%',
                    }}
                  >
                    Name
                  </th>
                  <th
                    style={{
                      textAlign: 'left',
                      padding: '6px 10px',
                      fontFamily: "'Cormorant Garamond', Georgia, serif",
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                    }}
                  >
                    Occupation
                  </th>
                </tr>
              </thead>
              <tbody>
                {BIODATA.familyBackground.map((member, idx) => (
                  <tr
                    key={member.relation}
                    style={{
                      backgroundColor: idx % 2 === 1 ? '#F3E8D2' : '#FFF8E9',
                      borderTop: '0.75px solid rgba(212, 175, 55, 0.35)',
                    }}
                  >
                    <td
                      style={{
                        padding: '5px 10px',
                        fontWeight: 600,
                        color: '#851525',
                      }}
                    >
                      {member.relation}
                    </td>
                    <td
                      style={{
                        padding: '5px 10px',
                        fontWeight: 500,
                        color: '#3D161B',
                      }}
                    >
                      {member.name}
                    </td>
                    <td style={{ padding: '5px 10px', color: '#5D2A30' }}>
                      {member.occupation || '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Contact Information */}
          <div
            style={{
              backgroundColor: '#F3E8D2',
              border: '1px solid rgba(212, 175, 55, 0.65)',
              borderRadius: '10px',
              padding: '10px 16px',
            }}
          >
            <h2
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontSize: '14px',
                fontWeight: 700,
                color: '#68101C',
                margin: '0 0 6px 0',
              }}
            >
              Contact Information
            </h2>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                gap: '20px',
                fontSize: '11.5px',
              }}
            >
              <div>
                <strong style={{ color: '#851525' }}>Phone Number: </strong>
                <span>
                  {isContactVisible
                    ? BIODATA.contact.phone
                    : BIODATA.contact.maskedPhone}
                </span>
              </div>
              <div>
                <strong style={{ color: '#851525' }}>Address: </strong>
                <span>
                  {isContactVisible
                    ? BIODATA.contact.address
                    : BIODATA.contact.maskedAddress}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});

BiodataPdfTemplate.displayName = 'BiodataPdfTemplate';
