<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Author extends Model
{
    public static function getAllAuthors()
    {
        return [
            ['id' => 1, 'name' => 'J.K. Rowling', 'nationality' => 'British'],
            ['id' => 2, 'name' => 'George R.R. Martin', 'nationality' => 'American'],
            ['id' => 3, 'name' => 'Haruki Murakami', 'nationality' => 'Japanese'],
            ['id' => 4, 'name' => 'Agatha Christie', 'nationality' => 'British'],
            ['id' => 5, 'name' => 'Jane Austen', 'nationality' => 'British'],
        ];
    }
}
