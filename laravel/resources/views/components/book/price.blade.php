@props(['price'])
{{ number_format( $price * ( 1 + $sales_tax_late )) }}