import React, { memo, useCallback, useState } from 'react';
import { PDFDownloadModal } from './PDFDownloadModal';
import { hasPDF } from '../../utils/pdfMapping';
// Using Sikkim departments

// Sikkim departments organized in columns (similar to the original Delhi layout)
// Export for use in other components
export const sikkimDepartments = [
  {
    category: 'RTI Sikkim Police & Security',
    items: [
      'RTI Sikkim Police Department',
      'RTI Sikkim Fire Services Department',
      'RTI Sikkim Prisons Department',
      'RTI Sikkim Home Department',
      'RTI Sikkim Law Department',
      'RTI Sikkim Land Revenue & Disaster Management Department',
    ],
  },
  {
    category: 'RTI Sikkim Municipal & Housing',
    items: [
      'RTI Gangtok Municipal Corporation',
      'RTI Sikkim Urban Development Department',
      'RTI Sikkim Building & Housing Department',
      'RTI Sikkim Public Works Department',
      'RTI Sikkim Rural Development Department',
      'RTI Sikkim Roads & Bridges Department',
    ],
  },
  {
    category: 'RTI Sikkim Utilities & Infrastructure',
    items: [
      'RTI Sikkim Water Resources Department',
      'RTI Sikkim Power Department',
      'RTI Sikkim Energy & Power Department',
      'RTI Sikkim Public Health Engineering Department',
      'RTI Sikkim Irrigation & Flood Control Department',
    ],
  },
  {
    category: 'RTI Sikkim Government Services',
    items: [
      'RTI Sikkim Secretariat',
      'RTI Sikkim Revenue Department',
      'RTI Sikkim Education Department',
      'RTI Sikkim Health & Family Welfare Department',
      'RTI Sikkim Transport Department',
      'RTI Sikkim Finance Department',
      'RTI Sikkim Planning & Development Department',
    ],
  },
  {
    category: 'RTI Sikkim Social Welfare',
    items: [
      'RTI Sikkim Social Justice, Empowerment & Welfare Department',
      'RTI Sikkim Women, Child, Senior Citizen & Divyangjan Welfare Department',
      'RTI Sikkim Sports & Youth Affairs Department',
    ],
  },
  {
    category: 'RTI Sikkim Commerce & Industry',
    items: [
      'RTI Sikkim Labour Department',
      'RTI Sikkim Commerce & Industries Department',
      'RTI Sikkim Food & Civil Supplies Department',
      'RTI Sikkim Agriculture Department',
      'RTI Sikkim Cooperation Department',
      'RTI Sikkim Mines & Geology Department',
    ],
  },
  {
    category: 'RTI Sikkim Environment & Resources',
    items: [
      'RTI Sikkim Forest, Environment & Wildlife Management Department',
      'RTI Sikkim Mines & Geology Department',
      'RTI Sikkim Water Resources Department',
    ],
  },
  {
    category: 'RTI Sikkim Culture & Tourism',
    items: [
      'RTI Sikkim Tourism & Civil Aviation Department',
      'RTI Sikkim Culture Department',
      'RTI Sikkim Information & Public Relations Department',
      'RTI Sikkim Ecclesiastical Department',
    ],
  },
  {
    category: 'RTI Sikkim Information & Technology',
    items: [
      'RTI Sikkim Information Technology Department',
      'RTI Sikkim Science & Technology Department',
    ],
  },
  {
    category: 'RTI Sikkim Education & Health',
    items: [
      'RTI Sikkim Education Department',
      'RTI Sikkim Human Resource Development Department',
      'RTI Sikkim Skill Development Department',
      'RTI Sikkim Health & Family Welfare Department',
    ],
  },
];

interface RTIByDepartmentProps {
  // state prop removed - always uses Sikkim departments
}

const RTIByDepartmentComponent: React.FC<RTIByDepartmentProps> = () => {
  const [selectedDepartment, setSelectedDepartment] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Use Sikkim departments
  const departments = sikkimDepartments;
  const stateName = 'Sikkim';

  const handleDepartmentClick = useCallback((departmentName: string) => {
    // Check if PDF exists for this department
    if (hasPDF(departmentName)) {
      setSelectedDepartment(departmentName);
      setIsModalOpen(true);
    } else {
      // If no PDF, show alert
      console.warn(`No PDF found for department: ${departmentName}`);
      alert('PDF template not available for this department yet. Please contact support.');
    }
  }, []);

  const handleCloseModal = useCallback(() => {
    setIsModalOpen(false);
    setSelectedDepartment(null);
  }, []);

  // Render Sikkim departments with multi-column text layout
  return (
    <>
      <section className="bg-white py-12 md:py-16 lg:py-20" aria-label={`RTI Services by ${stateName} Department`}>
        <div className="max-w-6xl mx-auto px-4 md:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-3">
            <h2 className="mb-2 text-[32px] md:text-[36px] font-semibold text-gray-900">
              RTI for {stateName} Government Departments
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              You can file RTI applications for almost any {stateName} Government department or authority. Below are some commonly used categories. We also support RTI filing for other departments that are not listed here.
            </p>
          </div>

          {/* Compact Multi-Column Layout for Sikkim */}
          <nav aria-label="RTI Department Navigation" className="mt-8">
            <div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-x-4 md:gap-x-6 lg:gap-x-8 gap-y-4">
                {departments.map((column: { category: string; items: string[] }, columnIndex: number) => (
                  <div key={columnIndex} className="flex flex-col">
                    <h3 className="text-sm font-semibold text-gray-900 mb-1">{column.category}</h3>
                    <ul className="space-y-0.5">
                      {column.items.map((item: string, itemIndex: number) => (
                        <li key={itemIndex}>
                          <button
                            onClick={() => handleDepartmentClick(item)}
                            className="text-xs leading-tight text-gray-700 hover:text-primary-600 cursor-pointer transition-colors duration-150 block text-left w-full"
                            aria-label={`Download RTI template for ${item}`}
                          >
                            {item}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </nav>
        </div>
      </section>

      {/* PDF Download Modal */}
      {selectedDepartment && (
        <PDFDownloadModal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          departmentName={selectedDepartment}
        />
      )}
    </>
  );
};

export const RTIByDepartment = memo(RTIByDepartmentComponent);

