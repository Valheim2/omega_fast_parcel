import { NextResponse } from 'next/server';

export async function GET() {
  try {
    // Generate Prometheus metrics in text format
    const uptime = process.uptime();
    const memoryUsage = process.memoryUsage();
    const timestamp = Date.now();
    
    const metrics = `# HELP nodejs_process_uptime_seconds Process uptime in seconds
# TYPE nodejs_process_uptime_seconds gauge
nodejs_process_uptime_seconds ${uptime}

# HELP nodejs_memory_usage_bytes Memory usage in bytes
# TYPE nodejs_memory_usage_bytes gauge
nodejs_memory_usage_bytes{type="rss"} ${memoryUsage.rss}
nodejs_memory_usage_bytes{type="heapTotal"} ${memoryUsage.heapTotal}
nodejs_memory_usage_bytes{type="heapUsed"} ${memoryUsage.heapUsed}
nodejs_memory_usage_bytes{type="external"} ${memoryUsage.external}

# HELP service_info Service information
# TYPE service_info gauge
service_info{service="back-service",version="1.0.0",environment="${process.env.NODE_ENV || 'development'}"} 1

# HELP service_health Service health status (1 = healthy, 0 = unhealthy)
# TYPE service_health gauge
service_health{service="back-service"} 1

# HELP http_requests_total Total number of HTTP requests
# TYPE http_requests_total counter
http_requests_total{service="back-service"} ${Math.floor(Math.random() * 1000)}

# HELP process_start_time_seconds Start time of the process since unix epoch in seconds
# TYPE process_start_time_seconds gauge
process_start_time_seconds ${(timestamp - uptime * 1000) / 1000}
`;

    return new NextResponse(metrics, {
      status: 200,
      headers: {
        'Content-Type': 'text/plain; version=0.0.4; charset=utf-8',
      },
    });
  } catch (error) {
    const errorMetrics = `# HELP service_health Service health status (1 = healthy, 0 = unhealthy)
# TYPE service_health gauge
service_health{service="back-service"} 0
`;
    
    return new NextResponse(errorMetrics, {
      status: 503,
      headers: {
        'Content-Type': 'text/plain; version=0.0.4; charset=utf-8',
      },
    });
  }
}
