<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Water Quality Analysis Report</title>
    <style>
        body { font-family: 'Helvetica', sans-serif; color: #333; line-height: 1.6; }
        .header { text-align: center; border-bottom: 2px solid #355e7e; padding-bottom: 20px; margin-bottom: 30px; }
        .header h1 { color: #355e7e; margin: 0; text-transform: uppercase; }
        .header p { margin: 5px 0; font-size: 14px; color: #666; }
        .section { margin-bottom: 30px; }
        .section-title { background: #f4f7f9; padding: 8px 15px; border-left: 5px solid #355e7e; font-weight: bold; margin-bottom: 15px; text-transform: uppercase; font-size: 14px; }
        table { width: 100%; border-collapse: collapse; margin-bottom: 20px; }
        th, td { border: 1px solid #e0e0e0; padding: 10px; text-align: left; font-size: 13px; }
        th { background-color: #f9f9f9; color: #355e7e; font-weight: bold; }
        .meta-grid { display: flex; flex-wrap: wrap; }
        .meta-item { width: 50%; margin-bottom: 10px; font-size: 13px; }
        .meta-label { font-weight: bold; color: #666; }
        .footer { position: fixed; bottom: 0; width: 100%; text-align: center; font-size: 10px; color: #999; border-top: 1px solid #eee; padding-top: 10px; }
        .status-pass { color: green; font-weight: bold; }
        .status-fail { color: red; font-weight: bold; }
    </style>
</head>
<body>
    <div class="header">
        <h1>Water Quality Analysis Report</h1>
        <p>GeoNeeds Sri Lanka - Expert Hydrogeological Solutions</p>
        <p>Certificate No: {{ $report_no }} | Date: {{ $date }}</p>
    </div>

    <div class="section">
        <div class="section-title">Client & Project Information</div>
        <table style="border: none;">
            <tr>
                <td style="border: none; width: 50%; padding: 0;">
                    <p><span class="meta-label">Client Name:</span> {{ $client_name }}</p>
                    <p><span class="meta-label">Location:</span> {{ $location }}</p>
                </td>
                <td style="border: none; width: 50%; padding: 0;">
                    <p><span class="meta-label">Sample Source:</span> {{ $source_type }}</p>
                    <p><span class="meta-label">Project ID:</span> {{ $project_id }}</p>
                </td>
            </tr>
        </table>
    </div>

    <div class="section">
        <div class="section-title">Physical & Chemical Parameters</div>
        <table>
            <thead>
                <tr>
                    <th>Parameter</th>
                    <th>Unit</th>
                    <th>Result</th>
                    <th>Standard (SLS 614)</th>
                    <th>Status</th>
                </tr>
            </thead>
            <tbody>
                @foreach($parameters as $p)
                <tr>
                    <td>{{ $p['name'] }}</td>
                    <td>{{ $p['unit'] }}</td>
                    <td>{{ $p['result'] }}</td>
                    <td>{{ $p['standard'] }}</td>
                    <td class="{{ $p['status'] == 'Pass' ? 'status-pass' : 'status-fail' }}">{{ $p['status'] }}</td>
                </tr>
                @endforeach
            </tbody>
        </table>
    </div>

    <div class="section">
        <div class="section-title">Bacteriological Analysis</div>
        <table>
            <tr>
                <th>Parameter</th>
                <th>Result (CFU/100ml)</th>
                <th>Standard</th>
            </tr>
            <tr>
                <td>Total Coliforms</td>
                <td>{{ $bacteria['total_coliforms'] }}</td>
                <td>Shall be absent</td>
            </tr>
            <tr>
                <td>E. coli</td>
                <td>{{ $bacteria['e_coli'] }}</td>
                <td>Shall be absent</td>
            </tr>
        </table>
    </div>

    <div class="section">
        <div class="section-title">Hydrogeologist Recommendations</div>
        <p style="font-size: 13px; background: #fffdf0; padding: 15px; border: 1px solid #f0e6cc; border-radius: 5px;">
            {{ $recommendations }}
        </p>
    </div>

    <div class="footer">
        This is a computer-generated report. GeoNeeds Sri Lanka.
    </div>
</body>
</html>