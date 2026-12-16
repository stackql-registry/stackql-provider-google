--- 
title: public_advertised_prefixes
hide_title: false
hide_table_of_contents: false
keywords:
  - public_advertised_prefixes
  - compute
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the public_advertised_prefixes resource in the google compute service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>public_advertised_prefixes</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="public_advertised_prefixes" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.compute.public_advertised_prefixes" /></td></tr>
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
    <td><CopyableCode code="id" /></td>
    <td><code>string (uint64)</code></td>
    <td>Output only. [Output Only] The unique identifier for the resource type. The server generates this identifier.</td>
</tr>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Name of the resource. Provided by the client when the resource is created. The name must be 1-63 characters long, and comply withRFC1035. Specifically, the name must be 1-63 characters long and match the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?` which means the first character must be a lowercase letter, and all following characters must be a dash, lowercase letter, or digit, except the last character, which cannot be a dash. (pattern: <code>&#91;a-z&#93;(?:&#91;-a-z0-9&#93;&#123;0,61&#125;&#91;a-z0-9&#93;)?</code>)</td>
</tr>
<tr>
    <td><CopyableCode code="byoipApiVersion" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] The version of BYOIP API. (V1, V2)</td>
</tr>
<tr>
    <td><CopyableCode code="creationTimestamp" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Creation timestamp inRFC3339 text format.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>An optional description of this resource. Provide this property when you create the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="dnsVerificationIp" /></td>
    <td><code>string</code></td>
    <td>The address to be used for reverse DNS verification.</td>
</tr>
<tr>
    <td><CopyableCode code="fingerprint" /></td>
    <td><code>string (byte)</code></td>
    <td>Fingerprint of this resource. A hash of the contents stored in this object. This field is used in optimistic locking. This field will be ignored when inserting a new PublicAdvertisedPrefix. An up-to-date fingerprint must be provided in order to update thePublicAdvertisedPrefix, otherwise the request will fail with error 412 conditionNotMet.  To see the latest fingerprint, make a get() request to retrieve a PublicAdvertisedPrefix.</td>
</tr>
<tr>
    <td><CopyableCode code="ipCidrRange" /></td>
    <td><code>string</code></td>
    <td>The address range, in CIDR format, represented by this public advertised prefix.</td>
</tr>
<tr>
    <td><CopyableCode code="ipv6AccessType" /></td>
    <td><code>string</code></td>
    <td>The internet access type for IPv6 Public Advertised Prefixes. (EXTERNAL, INTERNAL)</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Type of the resource. Alwayscompute#publicAdvertisedPrefix for public advertised prefixes. (default: compute#publicAdvertisedPrefix)</td>
</tr>
<tr>
    <td><CopyableCode code="pdpScope" /></td>
    <td><code>string</code></td>
    <td>Specifies how child public delegated prefix will be scoped. It could be one of following values:              - `REGIONAL`: The public delegated prefix is regional only. The      provisioning will take a few minutes.      - `GLOBAL`: The public delegated prefix is global only. The      provisioning will take ~4 weeks.      - `GLOBAL_AND_REGIONAL` [output only]: The public delegated prefixes is       BYOIP V1 legacy prefix. This is output only value and no longer       supported in BYOIP V2. (GLOBAL, GLOBAL_AND_REGIONAL, REGIONAL)</td>
</tr>
<tr>
    <td><CopyableCode code="publicDelegatedPrefixs" /></td>
    <td><code>array</code></td>
    <td>Output only. [Output Only] The list of public delegated prefixes that exist for this public advertised prefix.</td>
</tr>
<tr>
    <td><CopyableCode code="selfLink" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Server-defined URL for the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="sharedSecret" /></td>
    <td><code>string</code></td>
    <td>[Output Only] The shared secret to be used for reverse DNS verification.</td>
</tr>
<tr>
    <td><CopyableCode code="status" /></td>
    <td><code>string</code></td>
    <td>The status of the public advertised prefix. Possible values include:              - `INITIAL`: RPKI validation is complete.      - `PTR_CONFIGURED`: User has configured the PTR.      - `VALIDATED`: Reverse DNS lookup is successful.      - `REVERSE_DNS_LOOKUP_FAILED`: Reverse DNS lookup failed.      - `PREFIX_CONFIGURATION_IN_PROGRESS`: The prefix is being      configured.      - `PREFIX_CONFIGURATION_COMPLETE`: The prefix is fully configured.      - `PREFIX_REMOVAL_IN_PROGRESS`: The prefix is being removed. (ANNOUNCED_TO_INTERNET, INITIAL, PREFIX_CONFIGURATION_COMPLETE, PREFIX_CONFIGURATION_IN_PROGRESS, PREFIX_REMOVAL_IN_PROGRESS, PTR_CONFIGURED, READY_TO_ANNOUNCE, REVERSE_DNS_LOOKUP_FAILED, VALIDATED)</td>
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
    <td><CopyableCode code="id" /></td>
    <td><code>string</code></td>
    <td>[Output Only] Unique identifier for the resource; defined by the server.</td>
</tr>
<tr>
    <td><CopyableCode code="items" /></td>
    <td><code>array</code></td>
    <td>A list of PublicAdvertisedPrefix resources.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Type of the resource. Alwayscompute#publicAdvertisedPrefix for public advertised prefixes. (default: compute#publicAdvertisedPrefixList)</td>
</tr>
<tr>
    <td><CopyableCode code="nextPageToken" /></td>
    <td><code>string</code></td>
    <td>[Output Only] This token allows you to get the next page of results for list requests. If the number of results is larger thanmaxResults, use the nextPageToken as a value for the query parameter pageToken in the next list request. Subsequent list requests will have their own nextPageToken to continue paging through the results.</td>
</tr>
<tr>
    <td><CopyableCode code="selfLink" /></td>
    <td><code>string</code></td>
    <td>[Output Only] Server-defined URL for this resource.</td>
</tr>
<tr>
    <td><CopyableCode code="warning" /></td>
    <td><code>object</code></td>
    <td>[Output Only] Informational warning message.</td>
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
    <td><a href="#parameter-public_advertised_prefix"><code>public_advertised_prefix</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td></td>
    <td>Returns the specified PublicAdvertisedPrefix resource.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-max_results"><code>max_results</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-return_partial_success"><code>return_partial_success</code></a></td>
    <td>Lists the PublicAdvertisedPrefixes for a project.</td>
</tr>
<tr>
    <td><a href="#insert"><CopyableCode code="insert" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Creates a PublicAdvertisedPrefix in the specified project<br />using the parameters that are included in the request.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-public_advertised_prefix"><code>public_advertised_prefix</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Patches the specified Router resource with the data included in the<br />request. This method supportsPATCH<br />semantics and usesJSON merge<br />patch format and processing rules.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-public_advertised_prefix"><code>public_advertised_prefix</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Deletes the specified PublicAdvertisedPrefix</td>
</tr>
<tr>
    <td><a href="#announce"><CopyableCode code="announce" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-publicAdvertisedPrefix"><code>publicAdvertisedPrefix</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-requestId"><code>requestId</code></a></td>
    <td>Announces the specified PublicAdvertisedPrefix</td>
</tr>
<tr>
    <td><a href="#withdraw"><CopyableCode code="withdraw" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-publicAdvertisedPrefix"><code>publicAdvertisedPrefix</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-requestId"><code>requestId</code></a></td>
    <td>Withdraws the specified PublicAdvertisedPrefix</td>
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
<tr id="parameter-publicAdvertisedPrefix">
    <td><CopyableCode code="publicAdvertisedPrefix" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-public_advertised_prefix">
    <td><CopyableCode code="public_advertised_prefix" /></td>
    <td><code>string</code></td>
    <td> (wire: publicAdvertisedPrefix)</td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-max_results">
    <td><CopyableCode code="max_results" /></td>
    <td><code>integer (uint32)</code></td>
    <td> (wire: maxResults)</td>
</tr>
<tr id="parameter-order_by">
    <td><CopyableCode code="order_by" /></td>
    <td><code>string</code></td>
    <td> (wire: orderBy)</td>
</tr>
<tr id="parameter-page_token">
    <td><CopyableCode code="page_token" /></td>
    <td><code>string</code></td>
    <td> (wire: pageToken)</td>
</tr>
<tr id="parameter-requestId">
    <td><CopyableCode code="requestId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-request_id">
    <td><CopyableCode code="request_id" /></td>
    <td><code>string</code></td>
    <td> (wire: requestId)</td>
</tr>
<tr id="parameter-return_partial_success">
    <td><CopyableCode code="return_partial_success" /></td>
    <td><code>boolean</code></td>
    <td> (wire: returnPartialSuccess)</td>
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

Returns the specified PublicAdvertisedPrefix resource.

```sql
SELECT
id,
name,
byoipApiVersion,
creationTimestamp,
description,
dnsVerificationIp,
fingerprint,
ipCidrRange,
ipv6AccessType,
kind,
pdpScope,
publicDelegatedPrefixs,
selfLink,
sharedSecret,
status
FROM google.compute.public_advertised_prefixes
WHERE public_advertised_prefix = '{{ public_advertised_prefix }}' -- required
AND project = '{{ project }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists the PublicAdvertisedPrefixes for a project.

```sql
SELECT
id,
items,
kind,
nextPageToken,
selfLink,
warning
FROM google.compute.public_advertised_prefixes
WHERE project = '{{ project }}' -- required
AND filter = '{{ filter }}'
AND max_results = '{{ max_results }}'
AND order_by = '{{ order_by }}'
AND page_token = '{{ page_token }}'
AND return_partial_success = '{{ return_partial_success }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="insert"
    values={[
        { label: 'insert', value: 'insert' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="insert">

Creates a PublicAdvertisedPrefix in the specified project<br />using the parameters that are included in the request.

```sql
INSERT INTO google.compute.public_advertised_prefixes (
data__description,
data__dnsVerificationIp,
data__fingerprint,
data__ipCidrRange,
data__ipv6AccessType,
data__name,
data__pdpScope,
data__sharedSecret,
data__status,
project,
request_id
)
SELECT 
'{{ description }}',
'{{ dnsVerificationIp }}',
'{{ fingerprint }}',
'{{ ipCidrRange }}',
'{{ ipv6AccessType }}',
'{{ name }}',
'{{ pdpScope }}',
'{{ sharedSecret }}',
'{{ status }}',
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
- name: public_advertised_prefixes
  props:
    - name: project
      value: "{{ project }}"
      description: Required parameter for the public_advertised_prefixes resource.
    - name: description
      value: "{{ description }}"
      description: |
        An optional description of this resource. Provide this property when you
        create the resource.
    - name: dnsVerificationIp
      value: "{{ dnsVerificationIp }}"
      description: |
        The address to be used for reverse DNS verification.
    - name: fingerprint
      value: "{{ fingerprint }}"
      description: |
        Fingerprint of this resource. A hash of the contents stored in this object.
        This field is used in optimistic locking. This field will be ignored when
        inserting a new PublicAdvertisedPrefix. An up-to-date
        fingerprint must be provided in order to update thePublicAdvertisedPrefix, otherwise the request will fail with
        error 412 conditionNotMet.
        To see the latest fingerprint, make a get() request to
        retrieve a PublicAdvertisedPrefix.
    - name: ipCidrRange
      value: "{{ ipCidrRange }}"
      description: |
        The address range, in CIDR format, represented by this public advertised
        prefix.
    - name: ipv6AccessType
      value: "{{ ipv6AccessType }}"
      description: |
        The internet access type for IPv6 Public Advertised Prefixes.
      valid_values: ['EXTERNAL', 'INTERNAL']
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
    - name: pdpScope
      value: "{{ pdpScope }}"
      description: |
        Specifies how child public delegated prefix will be scoped. It could
        be one of following values:
        - \`REGIONAL\`: The public delegated prefix is regional only. The
        provisioning will take a few minutes.
        - \`GLOBAL\`: The public delegated prefix is global only. The
        provisioning will take ~4 weeks.
        - \`GLOBAL_AND_REGIONAL\` [output only]: The public delegated prefixes is
        BYOIP V1 legacy prefix. This is output only value and no longer
        supported in BYOIP V2.
      valid_values: ['GLOBAL', 'GLOBAL_AND_REGIONAL', 'REGIONAL']
    - name: sharedSecret
      value: "{{ sharedSecret }}"
      description: |
        [Output Only] The shared secret to be used for reverse DNS verification.
    - name: status
      value: "{{ status }}"
      description: |
        The status of the public advertised prefix. Possible values include:
        - \`INITIAL\`: RPKI validation is complete.
        - \`PTR_CONFIGURED\`: User has configured the PTR.
        - \`VALIDATED\`: Reverse DNS lookup is successful.
        - \`REVERSE_DNS_LOOKUP_FAILED\`: Reverse DNS lookup failed.
        - \`PREFIX_CONFIGURATION_IN_PROGRESS\`: The prefix is being
        configured.
        - \`PREFIX_CONFIGURATION_COMPLETE\`: The prefix is fully configured.
        - \`PREFIX_REMOVAL_IN_PROGRESS\`: The prefix is being removed.
      valid_values: ['ANNOUNCED_TO_INTERNET', 'INITIAL', 'PREFIX_CONFIGURATION_COMPLETE', 'PREFIX_CONFIGURATION_IN_PROGRESS', 'PREFIX_REMOVAL_IN_PROGRESS', 'PTR_CONFIGURED', 'READY_TO_ANNOUNCE', 'REVERSE_DNS_LOOKUP_FAILED', 'VALIDATED']
    - name: request_id
      value: "{{ request_id }}"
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

Patches the specified Router resource with the data included in the<br />request. This method supportsPATCH<br />semantics and usesJSON merge<br />patch format and processing rules.

```sql
UPDATE google.compute.public_advertised_prefixes
SET 
data__description = '{{ description }}',
data__dnsVerificationIp = '{{ dnsVerificationIp }}',
data__fingerprint = '{{ fingerprint }}',
data__ipCidrRange = '{{ ipCidrRange }}',
data__ipv6AccessType = '{{ ipv6AccessType }}',
data__name = '{{ name }}',
data__pdpScope = '{{ pdpScope }}',
data__sharedSecret = '{{ sharedSecret }}',
data__status = '{{ status }}'
WHERE 
public_advertised_prefix = '{{ public_advertised_prefix }}' --required
AND project = '{{ project }}' --required
AND request_id = '{{ request_id}}'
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
zone;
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

Deletes the specified PublicAdvertisedPrefix

```sql
DELETE FROM google.compute.public_advertised_prefixes
WHERE public_advertised_prefix = '{{ public_advertised_prefix }}' --required
AND project = '{{ project }}' --required
AND request_id = '{{ request_id }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="announce"
    values={[
        { label: 'announce', value: 'announce' },
        { label: 'withdraw', value: 'withdraw' }
    ]}
>
<TabItem value="announce">

Announces the specified PublicAdvertisedPrefix

```sql
EXEC google.compute.public_advertised_prefixes.announce 
@publicAdvertisedPrefix='{{ publicAdvertisedPrefix }}' --required, 
@project='{{ project }}' --required, 
@requestId='{{ requestId }}'
;
```
</TabItem>
<TabItem value="withdraw">

Withdraws the specified PublicAdvertisedPrefix

```sql
EXEC google.compute.public_advertised_prefixes.withdraw 
@publicAdvertisedPrefix='{{ publicAdvertisedPrefix }}' --required, 
@project='{{ project }}' --required, 
@requestId='{{ requestId }}'
;
```
</TabItem>
</Tabs>
