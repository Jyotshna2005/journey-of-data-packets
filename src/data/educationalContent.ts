import { EducationalTopic } from '../types';

export const EDUCATIONAL_TOPICS: EducationalTopic[] = [
  {
    id: 'packet',
    title: 'What is a Data Packet?',
    badge: 'Core Concept',
    summary: 'A formatted unit of data carried by a packet-switched network.',
    content: 'In computer networking, data sent over the Internet is broken down into small, standardized chunks called packets. Every packet contains two main parts: the Header (which stores routing info like Source IP, Destination IP, Protocol, and Sequence Number) and the Payload (the actual slice of data being transmitted, such as an image byte or text snippet).',
    iconName: 'Package'
  },
  {
    id: 'router',
    title: 'What is a Router?',
    badge: 'Hardware',
    summary: 'A networking device that forwards data packets between computer networks.',
    content: 'Routers operate at Layer 3 (Network Layer) of the OSI model. When a packet arrives at an interface, the router inspects its destination IP address, checks its routing table using algorithms like BGP or OSPF, and forwards the packet along the optimal next interface toward its final destination.',
    iconName: 'Router'
  },
  {
    id: 'hop',
    title: 'What is a Hop?',
    badge: 'Routing',
    summary: 'A portion of a path between source and destination traversed by a packet.',
    content: 'A "hop" occurs each time a packet moves from one network router or intermediate device to the next. The Time to Live (TTL) field in a packet IP header decreases by 1 at every hop to prevent packets from endlessly looping around corrupted routes on the Internet.',
    iconName: 'GitCommit'
  },
  {
    id: 'latency',
    title: 'What is Latency?',
    badge: 'Performance',
    summary: 'The time delay (measured in milliseconds) for a packet to travel across a network.',
    content: 'Network latency is composed of four main factors: Transmission Delay (time to push bits onto wire), Propagation Delay (speed of light travel time), Processing Delay (router packet header inspection), and Queuing Delay (waiting time in router memory buffers during traffic bursts).',
    iconName: 'Zap'
  },
  {
    id: 'packet-loss',
    title: 'What is Packet Loss?',
    badge: 'Network Issue',
    summary: 'When one or more packets traveling across a network fail to reach their destination.',
    content: 'Packet loss typically happens when router buffers overflow during heavy network congestion, hardware degrades, or wireless signals suffer from radio noise. When loss occurs in TCP connections, missing packets must be requested again through retransmission.',
    iconName: 'AlertTriangle'
  },
  {
    id: 'retransmission',
    title: 'What is Retransmission?',
    badge: 'Reliability',
    summary: 'The resending of data packets that were lost, corrupted, or unacknowledged.',
    content: 'Protocols like TCP guarantee reliable delivery by requiring the receiver to send ACK (Acknowledgement) messages back to the sender. If the sender does not receive an ACK before a timer expires, it assumes the packet was lost and automatically retransmits a duplicate packet.',
    iconName: 'RotateCcw'
  },
  {
    id: 'reassembly',
    title: 'What is Packet Reassembly?',
    badge: 'Data Integrity',
    summary: 'The process of reordering and combining received packets into the original data.',
    content: 'Because packets can travel along different physical network paths and arrive out of order, the destination operating system collects incoming packets in a reassembly queue, sorts them according to sequence numbers, checks for missing chunks, and reconstructs the complete file or web page.',
    iconName: 'Layers'
  }
];
