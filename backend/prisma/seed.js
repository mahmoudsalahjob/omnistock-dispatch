const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  await prisma.inventoryItem.deleteMany({});
  await prisma.shipment.deleteMany({});
  await prisma.supportTicket.deleteMany({});
  await prisma.supplier.deleteMany({});

  console.log('Seeding OmniStock database...');

  // Inventory Items
  await prisma.inventoryItem.createMany({
    data: [
      { itemCode: 'INV-1001', name: 'Industrial Hydraulic Pump X-9', category: 'Hardware', stockQuantity: 142, warehouseLocation: 'Warehouse A-Bay 3', status: 'active' },
      { itemCode: 'INV-1002', name: 'Precision Laser Sensor Module', category: 'Electronics', stockQuantity: 580, warehouseLocation: 'Warehouse B-Bay 1', status: 'active' },
      { itemCode: 'INV-1003', name: 'Heavy-Duty Steel Bracket 12in', category: 'Hardware', stockQuantity: 1250, warehouseLocation: 'Warehouse A-Bay 5', status: 'active' },
      { itemCode: 'INV-1004', name: 'Fiber Optic Transceiver 10G', category: 'Electronics', stockQuantity: 310, warehouseLocation: 'Warehouse B-Bay 4', status: 'active' },
      { itemCode: 'INV-1005', name: 'Automated Conveyor Roller Belt', category: 'Machinery', stockQuantity: 85, warehouseLocation: 'Warehouse C-Bay 2', status: 'active' },
      { itemCode: 'INV-1006', name: 'Digital Torque Wrench Pro', category: 'Tools', stockQuantity: 94, warehouseLocation: 'Warehouse C-Bay 8', status: 'active' },
      { itemCode: 'INV-1007', name: 'Pneumatic Actuator Valve 24V', category: 'Hardware', stockQuantity: 215, warehouseLocation: 'Warehouse A-Bay 2', status: 'active' },
    ],
  });

  // Shipments
  await prisma.shipment.createMany({
    data: [
      { trackingNumber: 'TRK-908123', destination: 'Chicago Distribution Center #4', carrier: 'FedEx Freight', status: 'In Transit' },
      { trackingNumber: 'TRK-908124', destination: 'Dallas Regional Hub', carrier: 'UPS Supply Chain', status: 'Out for Delivery' },
      { trackingNumber: 'TRK-908125', destination: 'Seattle Fulfillment Center', carrier: 'DHL Global', status: 'Processing' },
      { trackingNumber: 'TRK-908126', destination: 'Miami Logistics Terminal', carrier: 'XPO Logistics', status: 'Delivered' },
    ],
  });

  // Support Tickets
  await prisma.supportTicket.createMany({
    data: [
      { customerName: 'Marcus Vance', subject: 'Delay in Sensor Module shipment', message: 'Our order for Precision Laser Sensor Modules has been stuck in transit for 3 days. Please update delivery ETA.', status: 'Open' },
      { customerName: 'Elena Rostova', subject: 'Invoice discrepancy on PO-4492', message: 'The freight charges listed on invoice PO-4492 do our agreed corporate discount rate. Kindly review.', status: 'In Progress' },
      { customerName: 'Sarah Jenkins', subject: 'Warehouse A bay access badge request', message: 'New logistics coordinator needs badge access provisioning for Warehouse A loading docks.', status: 'Closed' },
    ],
  });

  // Suppliers
  await prisma.supplier.createMany({
    data: [
      { name: 'Apex Industrial Supply Co.', contactEmail: 'orders@apexindustrial.com', category: 'Hardware', leadTimeDays: 3, rating: 4.8 },
      { name: 'Vertex Electronics Group', contactEmail: 'sales@vertexelec.net', category: 'Electronics', leadTimeDays: 5, rating: 4.6 },
      { name: 'Titan Machining & Parts', contactEmail: 'dispatch@titanparts.org', category: 'Machinery', leadTimeDays: 7, rating: 4.9 },
      { name: 'Global Logistics & Tools', contactEmail: 'support@globallogistics.com', category: 'Tools', leadTimeDays: 2, rating: 4.7 },
    ],
  });

  console.log('Database seeding completed successfully.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
