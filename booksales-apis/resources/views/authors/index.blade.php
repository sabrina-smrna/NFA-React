<!DOCTYPE html>
<html>
<head>
    <title>Author List</title>
</head>
<body>
    <h1>Daftar Penulis Buku</h1>
    <ul>
        @foreach($authors as $author)
            <li>{{ $author['id'] }} - {{ $author['name'] }} ({{ $author['nationality'] }})</li>
        @endforeach
    </ul>
</body>
</html>
