<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Resistivity Survey (VES) Report</title>
    <style>
        body { font-family: 'Helvetica', sans-serif; color: #333; line-height: 1.6; }
        .header { text-align: center; border-bottom: 2px solid #2c3e50; padding-bottom: 20px; margin-bottom: 30px; }
        .header h1 { color: #2c3e50; margin: 0; text-transform: uppercase; }
        .section { margin-bottom: 30px; }
        .section-title { background: #ecf0f1; padding: 8px 15px; border-left: 5px solid #2c3e50; font-weight: bold; margin-bottom: 15px; }
        table { width: 100%; border-collapse: collapse; margin-bottom: 20px; }
        th, td { border: 1px solid #bdc3c7; padding: 8px; text-align: left; font-size: 12px; }
        th { background-color: #f2f2f2; color: #2c3e50; }
        .conclusion-box { background: #fdfefe; border: 2px solid #2c3e50; padding: 20px; margin-top: 20px; }
        .point-marker { font-weight: bold; color: #e67e22; }
    </style>
</head>
<body>
    <div class="header">
        <h1>Hydrogeological Investigation Report</h1>
        <p>Vertical Electrical Sounding (VES) & Aquifer Mapping</p>
        <p>Date: {{ $date }} | Location: {{ $location }}</p>
    </div>

    <div class="section">
        <div class="section-title">Survey Methodology</div>
        <p style="font-size: 12px;">
            The survey was conducted using the Schlumberger electrode configuration. 1D Vertical Electrical Sounding (VES) was performed to determine the sub-surface geological stratification and identify potential water-bearing formations (aquifers).
        </p>
    </div>

    <div class="section">
        <div class="section-title">Interpreted Geological Layers</div>
        <table>
            <thead>
                <tr>
                    <th>Layer</th>
                    <th>Depth Range (m)</th>
                    <th>True Resistivity (Ωm)</th>
                    <th>Inferred Lithology</th>
                    <th>Hydrogeological Potential</th>
                </tr>
            </thead>
            <tbody>
                @foreach($layers as $index => $layer)
                <tr>
                    <td>{{ $index + 1 }}</td>
                    <td>{{ $layer['depth'] }}</td>
                    <td>{{ $layer['resistivity'] }}</td>
                    <td>{{ $layer['lithology'] }}</td>
                    <td>{{ $layer['potential'] }}</td>
                </tr>
                @endforeach
            </tbody>
        </table>
    </div>

    <div class="section">
        <div class="section-title">Final Recommendations</div>
        <div class="conclusion-box">
            <p><span class="point-marker">Recommended Drilling Depth:</span> {{ $rec_depth }} meters</p>
            <p><span class="point-marker">Borehole Diameter:</span> {{ $borehole_dia }} inches</p>
            <p><span class="point-marker">Expected Yield:</span> {{ $expected_yield }}</p>
            <hr>
            <p style="font-size: 13px;"><strong>Technical Note:</strong> {{ $technical_note }}</p>
        </div>
    </div>

    <div style="margin-top: 50px; text-align: right;">
        <div style="display: inline-block; text-align: center;">
            <p>__________________________</p>
            <p style="font-size: 12px; font-weight: bold;">Senior Hydrogeologist</p>
            <p style="font-size: 10px;">GeoNeeds Sri Lanka</p>
        </div>
    </div>
</body>
</html>