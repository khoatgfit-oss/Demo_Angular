import { Component } from '@angular/core';

@Component({
    selector: 'app-volume-details',
    templateUrl: './volume-details.component.html',
    styleUrls: ['./volume-details.component.css']
})
export class VolumeDetailsComponent {
    volumeData = {
        id: '200 (0x00C8)',
        used: '150.00 GiB',
        total: '500.00 GiB',
        pool: 'OpPool_001',
        volumeType: 'Open-V',
        capacitySaving: 'Compression',
        capacitySavingStatus: 'Enabled',
        assignedServers: 2,
        servers: 'Server_A, Server_B',
        snapshots: 12,
        volumeGroup: 'VolumeGroup_Default'
    };

    activeTab = 'performance';

    // Chart hover state
    chartHover: { [key: string]: { active: boolean; x: number; value: number; timestamp: string; label: string } } = {
        iops: { active: false, x: 0, value: 0, timestamp: '', label: 'IOPS' },
        responseTime: { active: false, x: 0, value: 0, timestamp: '', label: 'Response Time' },
        transferRate: { active: false, x: 0, value: 0, timestamp: '', label: 'Transfer Rate' }
    };

    // Generate real-time timestamps for X-axis
    getTimeLabels(): string[] {
        const now = new Date();
        const labels: string[] = [];
        for (let i = 4; i >= 0; i--) {
            const time = new Date(now.getTime() - i * 60000); // 1 minute intervals
            const hours = time.getHours().toString().padStart(2, '0');
            const minutes = time.getMinutes().toString().padStart(2, '0');
            labels.push(`${hours}:${minutes}`);
        }
        return labels;
    }

    // Handle mouse move over chart
    onChartMouseMove(event: MouseEvent, chartKey: string): void {
        const target = event.currentTarget as HTMLElement;
        const rect = target.getBoundingClientRect();
        const x = event.clientX - rect.left;

        // Mock value calculation (in real app, interpolate from actual data)
        let value = 0;
        if (chartKey === 'iops') {
            value = Math.floor(50 + Math.random() * 100);
        } else if (chartKey === 'responseTime') {
            value = Math.floor(500 + Math.random() * 1500); // microseconds
        } else if (chartKey === 'transferRate') {
            value = Number.parseFloat((1 + Math.random() * 5).toFixed(2)); // MiB/s
        }

        // Generate timestamp
        const now = new Date();
        const timestamp = now.getFullYear() + '-' +
            String(now.getMonth() + 1).padStart(2, '0') + '-' +
            String(now.getDate()).padStart(2, '0') + ' ' +
            String(now.getHours()).padStart(2, '0') + ':' +
            String(now.getMinutes()).padStart(2, '0') + ':' +
            String(now.getSeconds()).padStart(2, '0');

        this.chartHover[chartKey] = {
            active: true,
            x: x,
            value: value,
            timestamp: timestamp,
            label: this.chartHover[chartKey].label
        };
    }

    // Handle mouse leave from chart
    onChartMouseLeave(chartKey: string): void {
        this.chartHover[chartKey].active = false;
    }

    // Format value for display
    getFormattedValue(chartKey: string): string {
        const value = this.chartHover[chartKey].value;
        if (chartKey === 'iops') {
            return value.toString();
        } else if (chartKey === 'responseTime') {
            return `${(value / 1000).toFixed(2)} µs`;
        } else if (chartKey === 'transferRate') {
            return `${value.toFixed(2)} MiB/s`;
        }
        return value.toString();
    }
}
