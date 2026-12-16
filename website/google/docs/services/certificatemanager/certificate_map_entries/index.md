--- 
title: certificate_map_entries
hide_title: false
hide_table_of_contents: false
keywords:
  - certificate_map_entries
  - certificatemanager
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the certificate_map_entries resource in the google certificatemanager service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>certificate_map_entries</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="certificate_map_entries" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.certificatemanager.certificate_map_entries" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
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
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Identifier. A user-defined name of the Certificate Map Entry. Certificate Map Entry names must be unique globally and match pattern `projects/*/locations/*/certificateMaps/*/certificateMapEntries/*`.</td>
</tr>
<tr>
    <td><CopyableCode code="certificates" /></td>
    <td><code>array</code></td>
    <td>Optional. A set of Certificates defines for the given `hostname`. There can be defined up to four certificates in each Certificate Map Entry. Each certificate must match pattern `projects/*/locations/*/certificates/*`.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp of a Certificate Map Entry.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. One or more paragraphs of text description of a certificate map entry.</td>
</tr>
<tr>
    <td><CopyableCode code="hostname" /></td>
    <td><code>string</code></td>
    <td>A Hostname (FQDN, e.g. `example.com`) or a wildcard hostname expression (`*.example.com`) for a set of hostnames with common suffix. Used as Server Name Indication (SNI) for selecting a proper certificate.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Set of labels associated with a Certificate Map Entry.</td>
</tr>
<tr>
    <td><CopyableCode code="matcher" /></td>
    <td><code>string</code></td>
    <td>A predefined matcher for particular cases, other than SNI selection. (MATCHER_UNSPECIFIED, PRIMARY)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. A serving state of this Certificate Map Entry. (SERVING_STATE_UNSPECIFIED, ACTIVE, PENDING)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The update timestamp of a Certificate Map Entry.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="list">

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
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Identifier. A user-defined name of the Certificate Map Entry. Certificate Map Entry names must be unique globally and match pattern `projects/*/locations/*/certificateMaps/*/certificateMapEntries/*`.</td>
</tr>
<tr>
    <td><CopyableCode code="certificates" /></td>
    <td><code>array</code></td>
    <td>Optional. A set of Certificates defines for the given `hostname`. There can be defined up to four certificates in each Certificate Map Entry. Each certificate must match pattern `projects/*/locations/*/certificates/*`.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp of a Certificate Map Entry.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. One or more paragraphs of text description of a certificate map entry.</td>
</tr>
<tr>
    <td><CopyableCode code="hostname" /></td>
    <td><code>string</code></td>
    <td>A Hostname (FQDN, e.g. `example.com`) or a wildcard hostname expression (`*.example.com`) for a set of hostnames with common suffix. Used as Server Name Indication (SNI) for selecting a proper certificate.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Set of labels associated with a Certificate Map Entry.</td>
</tr>
<tr>
    <td><CopyableCode code="matcher" /></td>
    <td><code>string</code></td>
    <td>A predefined matcher for particular cases, other than SNI selection. (MATCHER_UNSPECIFIED, PRIMARY)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. A serving state of this Certificate Map Entry. (SERVING_STATE_UNSPECIFIED, ACTIVE, PENDING)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The update timestamp of a Certificate Map Entry.</td>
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
    <td><a href="#get"><CopyableCode code="get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-certificate_maps_id"><code>certificate_maps_id</code></a>, <a href="#parameter-certificate_map_entries_id"><code>certificate_map_entries_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets details of a single CertificateMapEntry.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-certificate_maps_id"><code>certificate_maps_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists CertificateMapEntries in a given project and location.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-certificate_maps_id"><code>certificate_maps_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-certificate_map_entry_id"><code>certificate_map_entry_id</code></a></td>
    <td>Creates a new CertificateMapEntry in a given project and location.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-certificate_maps_id"><code>certificate_maps_id</code></a>, <a href="#parameter-certificate_map_entries_id"><code>certificate_map_entries_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates a CertificateMapEntry.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-certificate_maps_id"><code>certificate_maps_id</code></a>, <a href="#parameter-certificate_map_entries_id"><code>certificate_map_entries_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes a single CertificateMapEntry.</td>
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
<tr id="parameter-certificate_map_entries_id">
    <td><CopyableCode code="certificate_map_entries_id" /></td>
    <td><code>string</code></td>
    <td> (wire: certificateMapEntriesId)</td>
</tr>
<tr id="parameter-certificate_maps_id">
    <td><CopyableCode code="certificate_maps_id" /></td>
    <td><code>string</code></td>
    <td> (wire: certificateMapsId)</td>
</tr>
<tr id="parameter-locations_id">
    <td><CopyableCode code="locations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: locationsId)</td>
</tr>
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-certificate_map_entry_id">
    <td><CopyableCode code="certificate_map_entry_id" /></td>
    <td><code>string</code></td>
    <td> (wire: certificateMapEntryId)</td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-order_by">
    <td><CopyableCode code="order_by" /></td>
    <td><code>string</code></td>
    <td> (wire: orderBy)</td>
</tr>
<tr id="parameter-page_size">
    <td><CopyableCode code="page_size" /></td>
    <td><code>integer (int32)</code></td>
    <td> (wire: pageSize)</td>
</tr>
<tr id="parameter-page_token">
    <td><CopyableCode code="page_token" /></td>
    <td><code>string</code></td>
    <td> (wire: pageToken)</td>
</tr>
<tr id="parameter-update_mask">
    <td><CopyableCode code="update_mask" /></td>
    <td><code>string (google-fieldmask)</code></td>
    <td> (wire: updateMask)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

Gets details of a single CertificateMapEntry.

```sql
SELECT
name,
certificates,
createTime,
description,
hostname,
labels,
matcher,
state,
updateTime
FROM google.certificatemanager.certificate_map_entries
WHERE locations_id = '{{ locations_id }}' -- required
AND certificate_maps_id = '{{ certificate_maps_id }}' -- required
AND certificate_map_entries_id = '{{ certificate_map_entries_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists CertificateMapEntries in a given project and location.

```sql
SELECT
name,
certificates,
createTime,
description,
hostname,
labels,
matcher,
state,
updateTime
FROM google.certificatemanager.certificate_map_entries
WHERE locations_id = '{{ locations_id }}' -- required
AND certificate_maps_id = '{{ certificate_maps_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND order_by = '{{ order_by }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="create"
    values={[
        { label: 'create', value: 'create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="create">

Creates a new CertificateMapEntry in a given project and location.

```sql
INSERT INTO google.certificatemanager.certificate_map_entries (
data__certificates,
data__description,
data__hostname,
data__labels,
data__matcher,
data__name,
locations_id,
certificate_maps_id,
projectsId,
certificate_map_entry_id
)
SELECT 
'{{ certificates }}',
'{{ description }}',
'{{ hostname }}',
'{{ labels }}',
'{{ matcher }}',
'{{ name }}',
'{{ locations_id }}',
'{{ certificate_maps_id }}',
'{{ projectsId }}',
'{{ certificate_map_entry_id }}'
RETURNING
name,
done,
error,
metadata,
response
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: certificate_map_entries
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the certificate_map_entries resource.
    - name: certificate_maps_id
      value: "{{ certificate_maps_id }}"
      description: Required parameter for the certificate_map_entries resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the certificate_map_entries resource.
    - name: certificates
      value:
        - "{{ certificates }}"
      description: |
        Optional. A set of Certificates defines for the given \`hostname\`. There can be defined up to four certificates in each Certificate Map Entry. Each certificate must match pattern \`projects/*/locations/*/certificates/*\`.
    - name: description
      value: "{{ description }}"
      description: |
        Optional. One or more paragraphs of text description of a certificate map entry.
    - name: hostname
      value: "{{ hostname }}"
      description: |
        A Hostname (FQDN, e.g. \`example.com\`) or a wildcard hostname expression (\`*.example.com\`) for a set of hostnames with common suffix. Used as Server Name Indication (SNI) for selecting a proper certificate.
    - name: labels
      value: "{{ labels }}"
      description: |
        Optional. Set of labels associated with a Certificate Map Entry.
    - name: matcher
      value: "{{ matcher }}"
      description: |
        A predefined matcher for particular cases, other than SNI selection.
      valid_values: ['MATCHER_UNSPECIFIED', 'PRIMARY']
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. A user-defined name of the Certificate Map Entry. Certificate Map Entry names must be unique globally and match pattern \`projects/*/locations/*/certificateMaps/*/certificateMapEntries/*\`.
    - name: certificate_map_entry_id
      value: "{{ certificate_map_entry_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="patch"
    values={[
        { label: 'patch', value: 'patch' }
    ]}
>
<TabItem value="patch">

Updates a CertificateMapEntry.

```sql
UPDATE google.certificatemanager.certificate_map_entries
SET 
data__certificates = '{{ certificates }}',
data__description = '{{ description }}',
data__hostname = '{{ hostname }}',
data__labels = '{{ labels }}',
data__matcher = '{{ matcher }}',
data__name = '{{ name }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND certificate_maps_id = '{{ certificate_maps_id }}' --required
AND certificate_map_entries_id = '{{ certificate_map_entries_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
done,
error,
metadata,
response;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="delete"
    values={[
        { label: 'delete', value: 'delete' }
    ]}
>
<TabItem value="delete">

Deletes a single CertificateMapEntry.

```sql
DELETE FROM google.certificatemanager.certificate_map_entries
WHERE locations_id = '{{ locations_id }}' --required
AND certificate_maps_id = '{{ certificate_maps_id }}' --required
AND certificate_map_entries_id = '{{ certificate_map_entries_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
