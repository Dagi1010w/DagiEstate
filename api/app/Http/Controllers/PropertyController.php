<?php

namespace App\Http\Controllers;

use App\Models\Property;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Validator;

class PropertyController extends Controller
{
    public function index()
    {
        $properties = Property::with('user')->latest()->get();
        return response()->json($properties);
    }

    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'title' => 'required|string|max:255',
            'type' => 'required|in:House,Bungalow,Land,Apartment,Condo,Townhouse',
            'price' => 'required|numeric|min:0',
            'location' => 'required|string|max:255',
            'bedrooms' => 'nullable|integer|min:0',
            'bathrooms' => 'nullable|integer|min:0',
            'area' => 'required|integer|min:1',
            'description' => 'nullable|string',
            'features' => 'nullable|array',
            'contact_name' => 'nullable|string|max:255',
            'contact_email' => 'nullable|email|max:255',
            'contact_phone' => 'nullable|string|max:20',
            'images' => 'nullable|array',
            'image' => 'nullable|string',
            'featured' => 'boolean',
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        $property = Property::create([
            'user_id' => Auth::id(),
            ...$request->all(),
        ]);

        return response()->json($property->load('user'), 201);
    }

    public function show(Property $property)
    {
        return response()->json($property->load('user'));
    }

    public function update(Request $request, Property $property)
    {
        // Check if user owns the property
        if ($property->user_id !== Auth::id()) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $validator = Validator::make($request->all(), [
            'title' => 'sometimes|required|string|max:255',
            'type' => 'sometimes|required|in:House,Bungalow,Land,Apartment,Condo,Townhouse',
            'price' => 'sometimes|required|numeric|min:0',
            'location' => 'sometimes|required|string|max:255',
            'bedrooms' => 'nullable|integer|min:0',
            'bathrooms' => 'nullable|integer|min:0',
            'area' => 'sometimes|required|integer|min:1',
            'description' => 'nullable|string',
            'features' => 'nullable|array',
            'contact_name' => 'nullable|string|max:255',
            'contact_email' => 'nullable|email|max:255',
            'contact_phone' => 'nullable|string|max:20',
            'images' => 'nullable|array',
            'image' => 'nullable|string',
            'featured' => 'boolean',
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        $property->update($request->all());

        return response()->json($property->load('user'));
    }

    public function destroy(Property $property)
    {
        // Check if user owns the property
        if ($property->user_id !== Auth::id()) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $property->delete();

        return response()->json(['message' => 'Property deleted successfully']);
    }

    public function userProperties()
    {
        $properties = Auth::user()->properties()->latest()->get();
        return response()->json($properties);
    }
}
