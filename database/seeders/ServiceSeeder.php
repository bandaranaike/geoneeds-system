<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class ServiceSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $services = [
            [
                'name' => 'Groundwater Availability Surveys',
                'slug' => 'groundwater-availability-surveys',
                'description' => 'Precision geophysical surveys using 1D & 2D electrical resistivity imaging to identify groundwater aquifers before drilling.',
                'content' => 'Our groundwater availability surveys utilize state-of-the-art geophysical methods, including Vertical Electrical Sounding (VES) and 2D Resistivity Imaging (Electrical Resistivity Tomography - ERT). We help clients in Sri Lanka minimize the risk of dry wells by providing detailed data on aquifer depth, thickness, and geological formations. Whether for domestic, agricultural, or industrial use, our surveys ensure sustainable and reliable water extraction.',
                'icon' => 'Droplets',
                'image_url' => 'https://images.unsplash.com/photo-1518081461904-9d8f136351c2?q=80&w=1000',
            ],
            [
                'name' => 'Tube Well Construction Supervision',
                'slug' => 'tube-well-construction-supervision',
                'description' => 'Expert technical oversight during drilling, casing installation, and well development to ensure long-term yield and water purity.',
                'content' => 'Constructing a tube well is a significant investment. We provide on-site supervision of the entire drilling process to ensure technical standards are met. This includes supervising borehole drilling, overseeing the installation of high-quality casings and screens, and managing well development to maximize yield. We also conduct professional pumping tests to determine the sustainable yield of the well.',
                'icon' => 'Drill',
                'image_url' => 'https://images.unsplash.com/photo-1516937941344-00b4e0337589?q=80&w=1000',
            ],
            [
                'name' => 'Soil Engineering & Geotechnical Tests',
                'slug' => 'soil-engineering-tests',
                'description' => 'Comprehensive soil analysis including SPT and borehole drilling for safe and cost-effective foundation design.',
                'content' => 'Before any construction, understanding the soil characteristics is vital. We provide geotechnical services including borehole drilling and Standard Penetration Tests (SPT) across Sri Lanka. Our analysis helps engineers design safe foundations for buildings, bridges, and infrastructure. We provide detailed reports on soil stratification, load-bearing capacity, and groundwater levels encountered during drilling.',
                'icon' => 'LandPlot',
                'image_url' => 'https://images.unsplash.com/photo-1590487988256-9ed24133863e?q=80&w=1000',
            ],
            [
                'name' => 'Water Quality Analysis',
                'slug' => 'water-quality-analysis',
                'description' => 'Physical, chemical, and bacteriological testing to ensure your water source meets health and industrial standards.',
                'content' => 'We offer comprehensive water quality testing to verify the safety and suitability of your water source. Our tests cover essential parameters such as pH, turbidity, hardness, iron content, fluoride, and nitrates, as well as bacteriological tests for E. coli and total coliforms. We provide clear, easy-to-understand reports with recommendations for water treatment if necessary.',
                'icon' => 'FlaskConical',
                'image_url' => 'https://images.unsplash.com/photo-1582719471384-894fbb16e074?q=80&w=1000',
            ],
        ];

        foreach ($services as $service) {
            \App\Models\Service::updateOrCreate(['slug' => $service['slug']], $service);
        }
    }
}
