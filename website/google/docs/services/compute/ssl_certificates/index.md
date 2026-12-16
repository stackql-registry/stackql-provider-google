--- 
title: ssl_certificates
hide_title: false
hide_table_of_contents: false
keywords:
  - ssl_certificates
  - compute
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the ssl_certificates resource in the google compute service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>ssl_certificates</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="ssl_certificates" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.compute.ssl_certificates" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="region_ssl_certificates_get"
    values={[
        { label: 'region_ssl_certificates_get', value: 'region_ssl_certificates_get' },
        { label: 'get', value: 'get' },
        { label: 'region_ssl_certificates_list', value: 'region_ssl_certificates_list' },
        { label: 'aggregated_list', value: 'aggregated_list' }
    ]}
>
<TabItem value="region_ssl_certificates_get">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="id" /></td>
    <td><code>string (uint64)</code></td>
    <td>[Output Only] The unique identifier for the resource. This identifier is defined by the server.</td>
</tr>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Name of the resource. Provided by the client when the resource is created. The name must be 1-63 characters long, and comply withRFC1035. Specifically, the name must be 1-63 characters long and match the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?` which means the first character must be a lowercase letter, and all following characters must be a dash, lowercase letter, or digit, except the last character, which cannot be a dash. (pattern: <code>&#91;a-z&#93;(?:&#91;-a-z0-9&#93;&#123;0,61&#125;&#91;a-z0-9&#93;)?</code>)</td>
</tr>
<tr>
    <td><CopyableCode code="certificate" /></td>
    <td><code>string</code></td>
    <td>A value read into memory from a certificate file. The certificate file must be in PEM format. The certificate chain must be no greater than 5 certs long. The chain must include at least one intermediate cert.</td>
</tr>
<tr>
    <td><CopyableCode code="creationTimestamp" /></td>
    <td><code>string</code></td>
    <td>[Output Only] Creation timestamp inRFC3339 text format.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>An optional description of this resource. Provide this property when you create the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="expireTime" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Expire time of the certificate. RFC3339</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Type of the resource. Alwayscompute#sslCertificate for SSL certificates. (default: compute#sslCertificate)</td>
</tr>
<tr>
    <td><CopyableCode code="managed" /></td>
    <td><code>object</code></td>
    <td>Configuration and status of a managed SSL certificate. (id: SslCertificateManagedSslCertificate)</td>
</tr>
<tr>
    <td><CopyableCode code="privateKey" /></td>
    <td><code>string</code></td>
    <td>A value read into memory from a write-only private key file. The private key file must be in PEM format. For security, only insert requests include this field.</td>
</tr>
<tr>
    <td><CopyableCode code="region" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] URL of the region where the regional SSL Certificate resides. This field is not applicable to global SSL Certificate.</td>
</tr>
<tr>
    <td><CopyableCode code="selfLink" /></td>
    <td><code>string</code></td>
    <td>[Output only] Server-defined URL for the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="selfManaged" /></td>
    <td><code>object</code></td>
    <td>Configuration and status of a self-managed SSL certificate. (id: SslCertificateSelfManagedSslCertificate)</td>
</tr>
<tr>
    <td><CopyableCode code="subjectAlternativeNames" /></td>
    <td><code>array</code></td>
    <td>Output only. [Output Only] Domains associated with the certificate via Subject Alternative Name.</td>
</tr>
<tr>
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td>(Optional) Specifies the type of SSL certificate, either "SELF_MANAGED" or "MANAGED". If not specified, the certificate is self-managed and the fieldscertificate and private_key are used. (MANAGED, SELF_MANAGED, TYPE_UNSPECIFIED)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="get">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="id" /></td>
    <td><code>string (uint64)</code></td>
    <td>[Output Only] The unique identifier for the resource. This identifier is defined by the server.</td>
</tr>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Name of the resource. Provided by the client when the resource is created. The name must be 1-63 characters long, and comply withRFC1035. Specifically, the name must be 1-63 characters long and match the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?` which means the first character must be a lowercase letter, and all following characters must be a dash, lowercase letter, or digit, except the last character, which cannot be a dash. (pattern: <code>&#91;a-z&#93;(?:&#91;-a-z0-9&#93;&#123;0,61&#125;&#91;a-z0-9&#93;)?</code>)</td>
</tr>
<tr>
    <td><CopyableCode code="certificate" /></td>
    <td><code>string</code></td>
    <td>A value read into memory from a certificate file. The certificate file must be in PEM format. The certificate chain must be no greater than 5 certs long. The chain must include at least one intermediate cert.</td>
</tr>
<tr>
    <td><CopyableCode code="creationTimestamp" /></td>
    <td><code>string</code></td>
    <td>[Output Only] Creation timestamp inRFC3339 text format.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>An optional description of this resource. Provide this property when you create the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="expireTime" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Expire time of the certificate. RFC3339</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Type of the resource. Alwayscompute#sslCertificate for SSL certificates. (default: compute#sslCertificate)</td>
</tr>
<tr>
    <td><CopyableCode code="managed" /></td>
    <td><code>object</code></td>
    <td>Configuration and status of a managed SSL certificate. (id: SslCertificateManagedSslCertificate)</td>
</tr>
<tr>
    <td><CopyableCode code="privateKey" /></td>
    <td><code>string</code></td>
    <td>A value read into memory from a write-only private key file. The private key file must be in PEM format. For security, only insert requests include this field.</td>
</tr>
<tr>
    <td><CopyableCode code="region" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] URL of the region where the regional SSL Certificate resides. This field is not applicable to global SSL Certificate.</td>
</tr>
<tr>
    <td><CopyableCode code="selfLink" /></td>
    <td><code>string</code></td>
    <td>[Output only] Server-defined URL for the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="selfManaged" /></td>
    <td><code>object</code></td>
    <td>Configuration and status of a self-managed SSL certificate. (id: SslCertificateSelfManagedSslCertificate)</td>
</tr>
<tr>
    <td><CopyableCode code="subjectAlternativeNames" /></td>
    <td><code>array</code></td>
    <td>Output only. [Output Only] Domains associated with the certificate via Subject Alternative Name.</td>
</tr>
<tr>
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td>(Optional) Specifies the type of SSL certificate, either "SELF_MANAGED" or "MANAGED". If not specified, the certificate is self-managed and the fieldscertificate and private_key are used. (MANAGED, SELF_MANAGED, TYPE_UNSPECIFIED)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="region_ssl_certificates_list">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="id" /></td>
    <td><code>string</code></td>
    <td>[Output Only] Unique identifier for the resource; defined by the server.</td>
</tr>
<tr>
    <td><CopyableCode code="items" /></td>
    <td><code>array</code></td>
    <td>A list of SslCertificate resources.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. Type of resource. (default: compute#sslCertificateList)</td>
</tr>
<tr>
    <td><CopyableCode code="nextPageToken" /></td>
    <td><code>string</code></td>
    <td>[Output Only] This token allows you to get the next page of results for list requests. If the number of results is larger thanmaxResults, use the nextPageToken as a value for the query parameter pageToken in the next list request. Subsequent list requests will have their own nextPageToken to continue paging through the results.</td>
</tr>
<tr>
    <td><CopyableCode code="selfLink" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Server-defined URL for this resource.</td>
</tr>
<tr>
    <td><CopyableCode code="warning" /></td>
    <td><code>object</code></td>
    <td>[Output Only] Informational warning message.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="aggregated_list">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="id" /></td>
    <td><code>string (uint64)</code></td>
    <td>[Output Only] The unique identifier for the resource. This identifier is defined by the server.</td>
</tr>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Name of the resource. Provided by the client when the resource is created. The name must be 1-63 characters long, and comply withRFC1035. Specifically, the name must be 1-63 characters long and match the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?` which means the first character must be a lowercase letter, and all following characters must be a dash, lowercase letter, or digit, except the last character, which cannot be a dash. (pattern: <code>&#91;a-z&#93;(?:&#91;-a-z0-9&#93;&#123;0,61&#125;&#91;a-z0-9&#93;)?</code>)</td>
</tr>
<tr>
    <td><CopyableCode code="certificate" /></td>
    <td><code>string</code></td>
    <td>A value read into memory from a certificate file. The certificate file must be in PEM format. The certificate chain must be no greater than 5 certs long. The chain must include at least one intermediate cert.</td>
</tr>
<tr>
    <td><CopyableCode code="creationTimestamp" /></td>
    <td><code>string</code></td>
    <td>[Output Only] Creation timestamp inRFC3339 text format.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>An optional description of this resource. Provide this property when you create the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="expireTime" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Expire time of the certificate. RFC3339</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Type of the resource. Alwayscompute#sslCertificate for SSL certificates. (default: compute#sslCertificate)</td>
</tr>
<tr>
    <td><CopyableCode code="managed" /></td>
    <td><code>object</code></td>
    <td>Configuration and status of a managed SSL certificate. (id: SslCertificateManagedSslCertificate)</td>
</tr>
<tr>
    <td><CopyableCode code="privateKey" /></td>
    <td><code>string</code></td>
    <td>A value read into memory from a write-only private key file. The private key file must be in PEM format. For security, only insert requests include this field.</td>
</tr>
<tr>
    <td><CopyableCode code="region" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] URL of the region where the regional SSL Certificate resides. This field is not applicable to global SSL Certificate.</td>
</tr>
<tr>
    <td><CopyableCode code="selfLink" /></td>
    <td><code>string</code></td>
    <td>[Output only] Server-defined URL for the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="selfManaged" /></td>
    <td><code>object</code></td>
    <td>Configuration and status of a self-managed SSL certificate. (id: SslCertificateSelfManagedSslCertificate)</td>
</tr>
<tr>
    <td><CopyableCode code="subjectAlternativeNames" /></td>
    <td><code>array</code></td>
    <td>Output only. [Output Only] Domains associated with the certificate via Subject Alternative Name.</td>
</tr>
<tr>
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td>(Optional) Specifies the type of SSL certificate, either "SELF_MANAGED" or "MANAGED". If not specified, the certificate is self-managed and the fieldscertificate and private_key are used. (MANAGED, SELF_MANAGED, TYPE_UNSPECIFIED)</td>
</tr>
</tbody>
</table>
</TabItem>
</Tabs>

## Methods

The following methods are available for this resource:

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Accessible by</th>
    <th>Required Params</th>
    <th>Optional Params</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><a href="#region_ssl_certificates_get"><CopyableCode code="region_ssl_certificates_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-ssl_certificate"><code>ssl_certificate</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td></td>
    <td>Returns the specified SslCertificate resource in the specified region. Get<br />a list of available SSL certificates by making a list()<br />request.</td>
</tr>
<tr>
    <td><a href="#get"><CopyableCode code="get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-ssl_certificate"><code>ssl_certificate</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td></td>
    <td>Returns the specified SslCertificate resource.</td>
</tr>
<tr>
    <td><a href="#region_ssl_certificates_list"><CopyableCode code="region_ssl_certificates_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-max_results"><code>max_results</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-return_partial_success"><code>return_partial_success</code></a></td>
    <td>Retrieves the list of SslCertificate resources available to the specified<br />project in the specified region.</td>
</tr>
<tr>
    <td><a href="#aggregated_list"><CopyableCode code="aggregated_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-include_all_scopes"><code>include_all_scopes</code></a>, <a href="#parameter-max_results"><code>max_results</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-return_partial_success"><code>return_partial_success</code></a>, <a href="#parameter-service_project_number"><code>service_project_number</code></a></td>
    <td>Retrieves the list of all SslCertificate resources, regional and global,<br />available to the specified project.<br /><br />To prevent failure, Google recommends that you set the<br />`returnPartialSuccess` parameter to `true`.</td>
</tr>
<tr>
    <td><a href="#region_ssl_certificates_insert"><CopyableCode code="region_ssl_certificates_insert" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Creates a SslCertificate resource in the specified project and region using<br />the data included in the request</td>
</tr>
<tr>
    <td><a href="#insert"><CopyableCode code="insert" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Creates a SslCertificate resource in the specified project using the data<br />included in the request.</td>
</tr>
<tr>
    <td><a href="#region_ssl_certificates_delete"><CopyableCode code="region_ssl_certificates_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-ssl_certificate"><code>ssl_certificate</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Deletes the specified SslCertificate resource in the region.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-ssl_certificate"><code>ssl_certificate</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Deletes the specified SslCertificate resource.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-maxResults"><code>maxResults</code></a>, <a href="#parameter-orderBy"><code>orderBy</code></a>, <a href="#parameter-pageToken"><code>pageToken</code></a>, <a href="#parameter-returnPartialSuccess"><code>returnPartialSuccess</code></a></td>
    <td>Retrieves the list of SslCertificate resources available to the specified<br />project.</td>
</tr>
</tbody>
</table>

## Parameters

Parameters can be passed in the `WHERE` clause of a query. Check the [Methods](#methods) section to see which parameters are required or optional for each operation.

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr id="parameter-project">
    <td><CopyableCode code="project" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE project = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-region">
    <td><CopyableCode code="region" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-ssl_certificate">
    <td><CopyableCode code="ssl_certificate" /></td>
    <td><code>string</code></td>
    <td> (wire: sslCertificate)</td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-include_all_scopes">
    <td><CopyableCode code="include_all_scopes" /></td>
    <td><code>boolean</code></td>
    <td> (wire: includeAllScopes)</td>
</tr>
<tr id="parameter-maxResults">
    <td><CopyableCode code="maxResults" /></td>
    <td><code>integer (uint32)</code></td>
    <td></td>
</tr>
<tr id="parameter-max_results">
    <td><CopyableCode code="max_results" /></td>
    <td><code>integer (uint32)</code></td>
    <td> (wire: maxResults)</td>
</tr>
<tr id="parameter-orderBy">
    <td><CopyableCode code="orderBy" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-order_by">
    <td><CopyableCode code="order_by" /></td>
    <td><code>string</code></td>
    <td> (wire: orderBy)</td>
</tr>
<tr id="parameter-pageToken">
    <td><CopyableCode code="pageToken" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-page_token">
    <td><CopyableCode code="page_token" /></td>
    <td><code>string</code></td>
    <td> (wire: pageToken)</td>
</tr>
<tr id="parameter-request_id">
    <td><CopyableCode code="request_id" /></td>
    <td><code>string</code></td>
    <td> (wire: requestId)</td>
</tr>
<tr id="parameter-returnPartialSuccess">
    <td><CopyableCode code="returnPartialSuccess" /></td>
    <td><code>boolean</code></td>
    <td></td>
</tr>
<tr id="parameter-return_partial_success">
    <td><CopyableCode code="return_partial_success" /></td>
    <td><code>boolean</code></td>
    <td> (wire: returnPartialSuccess)</td>
</tr>
<tr id="parameter-service_project_number">
    <td><CopyableCode code="service_project_number" /></td>
    <td><code>string (int64)</code></td>
    <td> (wire: serviceProjectNumber)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="region_ssl_certificates_get"
    values={[
        { label: 'region_ssl_certificates_get', value: 'region_ssl_certificates_get' },
        { label: 'get', value: 'get' },
        { label: 'region_ssl_certificates_list', value: 'region_ssl_certificates_list' },
        { label: 'aggregated_list', value: 'aggregated_list' }
    ]}
>
<TabItem value="region_ssl_certificates_get">

Returns the specified SslCertificate resource in the specified region. Get<br />a list of available SSL certificates by making a list()<br />request.

```sql
SELECT
id,
name,
certificate,
creationTimestamp,
description,
expireTime,
kind,
managed,
privateKey,
region,
selfLink,
selfManaged,
subjectAlternativeNames,
type
FROM google.compute.ssl_certificates
WHERE region = '{{ region }}' -- required
AND ssl_certificate = '{{ ssl_certificate }}' -- required
AND project = '{{ project }}' -- required
;
```
</TabItem>
<TabItem value="get">

Returns the specified SslCertificate resource.

```sql
SELECT
id,
name,
certificate,
creationTimestamp,
description,
expireTime,
kind,
managed,
privateKey,
region,
selfLink,
selfManaged,
subjectAlternativeNames,
type
FROM google.compute.ssl_certificates
WHERE ssl_certificate = '{{ ssl_certificate }}' -- required
AND project = '{{ project }}' -- required
;
```
</TabItem>
<TabItem value="region_ssl_certificates_list">

Retrieves the list of SslCertificate resources available to the specified<br />project in the specified region.

```sql
SELECT
id,
items,
kind,
nextPageToken,
selfLink,
warning
FROM google.compute.ssl_certificates
WHERE region = '{{ region }}' -- required
AND project = '{{ project }}' -- required
AND filter = '{{ filter }}'
AND max_results = '{{ max_results }}'
AND order_by = '{{ order_by }}'
AND page_token = '{{ page_token }}'
AND return_partial_success = '{{ return_partial_success }}'
;
```
</TabItem>
<TabItem value="aggregated_list">

Retrieves the list of all SslCertificate resources, regional and global,<br />available to the specified project.<br /><br />To prevent failure, Google recommends that you set the<br />`returnPartialSuccess` parameter to `true`.

```sql
SELECT
id,
name,
certificate,
creationTimestamp,
description,
expireTime,
kind,
managed,
privateKey,
region,
selfLink,
selfManaged,
subjectAlternativeNames,
type
FROM google.compute.ssl_certificates
WHERE project = '{{ project }}' -- required
AND filter = '{{ filter }}'
AND include_all_scopes = '{{ include_all_scopes }}'
AND max_results = '{{ max_results }}'
AND order_by = '{{ order_by }}'
AND page_token = '{{ page_token }}'
AND return_partial_success = '{{ return_partial_success }}'
AND service_project_number = '{{ service_project_number }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="region_ssl_certificates_insert"
    values={[
        { label: 'region_ssl_certificates_insert', value: 'region_ssl_certificates_insert' },
        { label: 'insert', value: 'insert' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="region_ssl_certificates_insert">

Creates a SslCertificate resource in the specified project and region using<br />the data included in the request

```sql
INSERT INTO google.compute.ssl_certificates (
data__certificate,
data__creationTimestamp,
data__description,
data__id,
data__managed,
data__name,
data__privateKey,
data__selfLink,
data__selfManaged,
data__type,
region,
project,
request_id
)
SELECT 
'{{ certificate }}',
'{{ creationTimestamp }}',
'{{ description }}',
'{{ id }}',
'{{ managed }}',
'{{ name }}',
'{{ privateKey }}',
'{{ selfLink }}',
'{{ selfManaged }}',
'{{ type }}',
'{{ region }}',
'{{ project }}',
'{{ request_id }}'
RETURNING
id,
name,
clientOperationId,
creationTimestamp,
description,
endTime,
error,
getHealthOperationMetadata,
getVersionOperationMetadata,
httpErrorMessage,
httpErrorStatusCode,
insertTime,
instancesBulkInsertOperationMetadata,
kind,
operationGroupId,
operationType,
progress,
region,
selfLink,
setCommonInstanceMetadataOperationMetadata,
startTime,
status,
statusMessage,
targetId,
targetLink,
user,
warnings,
zone
;
```
</TabItem>
<TabItem value="insert">

Creates a SslCertificate resource in the specified project using the data<br />included in the request.

```sql
INSERT INTO google.compute.ssl_certificates (
data__certificate,
data__creationTimestamp,
data__description,
data__id,
data__managed,
data__name,
data__privateKey,
data__selfLink,
data__selfManaged,
data__type,
project,
request_id
)
SELECT 
'{{ certificate }}',
'{{ creationTimestamp }}',
'{{ description }}',
'{{ id }}',
'{{ managed }}',
'{{ name }}',
'{{ privateKey }}',
'{{ selfLink }}',
'{{ selfManaged }}',
'{{ type }}',
'{{ project }}',
'{{ request_id }}'
RETURNING
id,
name,
clientOperationId,
creationTimestamp,
description,
endTime,
error,
getHealthOperationMetadata,
getVersionOperationMetadata,
httpErrorMessage,
httpErrorStatusCode,
insertTime,
instancesBulkInsertOperationMetadata,
kind,
operationGroupId,
operationType,
progress,
region,
selfLink,
setCommonInstanceMetadataOperationMetadata,
startTime,
status,
statusMessage,
targetId,
targetLink,
user,
warnings,
zone
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: ssl_certificates
  props:
    - name: region
      value: "{{ region }}"
      description: Required parameter for the ssl_certificates resource.
    - name: project
      value: "{{ project }}"
      description: Required parameter for the ssl_certificates resource.
    - name: certificate
      value: "{{ certificate }}"
      description: |
        A value read into memory from a certificate file. The certificate file must
        be in PEM format. The certificate chain must be no greater than 5 certs
        long. The chain must include at least one intermediate cert.
    - name: creationTimestamp
      value: "{{ creationTimestamp }}"
      description: |
        [Output Only] Creation timestamp inRFC3339
        text format.
    - name: description
      value: "{{ description }}"
      description: |
        An optional description of this resource. Provide this property when you
        create the resource.
    - name: id
      value: "{{ id }}"
      description: |
        [Output Only] The unique identifier for the resource. This identifier is
        defined by the server.
    - name: managed
      description: |
        Configuration and status of a managed SSL certificate.
      value:
        domainStatus: "{{ domainStatus }}"
        domains:
          - "{{ domains }}"
        status: "{{ status }}"
    - name: name
      value: "{{ name }}"
      description: |
        Name of the resource. Provided by the client when the resource is created.
        The name must be 1-63 characters long, and comply withRFC1035.
        Specifically, the name must be 1-63 characters long and match the regular
        expression \`[a-z]([-a-z0-9]*[a-z0-9])?\` which means the first
        character must be a lowercase letter, and all following characters must
        be a dash, lowercase letter, or digit, except the last character, which
        cannot be a dash.
    - name: privateKey
      value: "{{ privateKey }}"
      description: |
        A value read into memory from a write-only private key file. The private
        key file must be in PEM format. For security, only insert
        requests include this field.
    - name: selfLink
      value: "{{ selfLink }}"
      description: |
        [Output only] Server-defined URL for the resource.
    - name: selfManaged
      description: |
        Configuration and status of a self-managed SSL certificate.
      value:
        certificate: "{{ certificate }}"
        privateKey: "{{ privateKey }}"
    - name: type
      value: "{{ type }}"
      description: |
        (Optional) Specifies the type of SSL certificate, either "SELF_MANAGED" or
        "MANAGED". If not specified, the certificate is self-managed and the fieldscertificate and private_key are used.
      valid_values: ['MANAGED', 'SELF_MANAGED', 'TYPE_UNSPECIFIED']
    - name: request_id
      value: "{{ request_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="region_ssl_certificates_delete"
    values={[
        { label: 'region_ssl_certificates_delete', value: 'region_ssl_certificates_delete' },
        { label: 'delete', value: 'delete' }
    ]}
>
<TabItem value="region_ssl_certificates_delete">

Deletes the specified SslCertificate resource in the region.

```sql
DELETE FROM google.compute.ssl_certificates
WHERE region = '{{ region }}' --required
AND ssl_certificate = '{{ ssl_certificate }}' --required
AND project = '{{ project }}' --required
AND request_id = '{{ request_id }}'
;
```
</TabItem>
<TabItem value="delete">

Deletes the specified SslCertificate resource.

```sql
DELETE FROM google.compute.ssl_certificates
WHERE ssl_certificate = '{{ ssl_certificate }}' --required
AND project = '{{ project }}' --required
AND request_id = '{{ request_id }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="list"
    values={[
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="list">

Retrieves the list of SslCertificate resources available to the specified<br />project.

```sql
EXEC google.compute.ssl_certificates.list 
@project='{{ project }}' --required, 
@filter='{{ filter }}', 
@maxResults='{{ maxResults }}', 
@orderBy='{{ orderBy }}', 
@pageToken='{{ pageToken }}', 
@returnPartialSuccess={{ returnPartialSuccess }}
;
```
</TabItem>
</Tabs>
